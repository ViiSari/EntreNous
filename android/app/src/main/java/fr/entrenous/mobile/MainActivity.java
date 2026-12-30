package fr.entrenous.mobile;

import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import androidx.activity.ComponentActivity;
import androidx.activity.result.ActivityResultLauncher;
import com.journeyapps.barcodescanner.ScanContract;
import com.journeyapps.barcodescanner.ScanOptions;
import org.json.JSONObject;

public final class MainActivity extends ComponentActivity {
    private static final String HOME = BuildConfig.WEB_ORIGIN + "/";
    private static final String HOST = Uri.parse(BuildConfig.WEB_ORIGIN).getHost();
    private WebView web;

    private final ActivityResultLauncher<ScanOptions> scanner = registerForActivityResult(
        new ScanContract(), result -> {
            String text = result.getContents();
            if (text == null || web == null || !trusted(Uri.parse(web.getUrl() == null ? "" : web.getUrl()))) return;
            Uri value = Uri.parse(text);
            String room = trusted(value) ? value.getQueryParameter("room") : null;
            if (!trusted(value) || room == null || !room.matches("[0-9]{4}")) {
                Toast.makeText(this, "Ce QR code ne correspond pas à Entre Nous.", Toast.LENGTH_SHORT).show();
                return;
            }
            web.evaluateJavascript("window.entreNousScanResult?.(" + JSONObject.quote(text) + ")", null);
        });

    private static boolean trusted(Uri uri) {
        return "https".equals(uri.getScheme()) && HOST.equalsIgnoreCase(uri.getHost())
                && (uri.getPort() == -1 || uri.getPort() == 443);
    }

    @Override public void onCreate(Bundle saved) {
        super.onCreate(saved);
        web = new WebView(this);
        web.setBackgroundColor(0xff181420);
        setContentView(web);
        web.setOnApplyWindowInsetsListener((view, insets) -> {
            if (android.os.Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets bars = insets.getInsets(android.view.WindowInsets.Type.systemBars());
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            }
            return insets;
        });
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        web.addJavascriptInterface(new NativeBridge(), "EntreNousAndroid");
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (!request.isForMainFrame()) return true;
                Uri uri = request.getUrl();
                if (trusted(uri)) return false;
                if ("https".equals(uri.getScheme()) && request.hasGesture()) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); } catch (Exception ignored) {}
                }
                return true;
            }
        });
        if (saved == null || web.restoreState(saved) == null) web.loadUrl(HOME);
    }

    private final class NativeBridge {
        @JavascriptInterface public void share(String text) {
            runOnUiThread(() -> {
                if (!trusted(Uri.parse(web.getUrl() == null ? "" : web.getUrl())) || text == null || text.length() > 2000) return;
                Intent i = new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text);
                startActivity(Intent.createChooser(i, "Inviter des proches"));
            });
        }
        @JavascriptInterface public void scan() {
            runOnUiThread(() -> {
                if (!trusted(Uri.parse(web.getUrl() == null ? "" : web.getUrl()))) return;
                ScanOptions o = new ScanOptions();
                o.setDesiredBarcodeFormats(ScanOptions.QR_CODE);
                o.setPrompt("Scanne le QR code d’un salon Entre Nous");
                o.setBeepEnabled(false);
                o.setOrientationLocked(false);
                scanner.launch(o);
            });
        }
    }

    @Override protected void onSaveInstanceState(Bundle out) {
        if (web != null) web.saveState(out);
        super.onSaveInstanceState(out);
    }

    @Override protected void onDestroy() {
        if (web != null) {
            web.removeJavascriptInterface("EntreNousAndroid");
            web.destroy();
        }
        super.onDestroy();
    }
}
