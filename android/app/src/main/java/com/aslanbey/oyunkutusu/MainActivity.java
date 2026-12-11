package com.aslanbey.oyunkutusu;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Bitmap;
import android.provider.MediaStore;
import java.io.File;
import java.io.FileOutputStream;
import android.net.Uri;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView web;
    private ValueCallback<Uri[]> fileCb;
    private static final int PICK = 41;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#141A3A"));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // rekor ve kayıtlı oyun için
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);
        web.setWebViewClient(new WebViewClient());
        // Profil fotoğrafı seçimi (<input type=file>) için galeri açılır
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                Intent cam = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
                Intent gal = new Intent(Intent.ACTION_GET_CONTENT);
                gal.addCategory(Intent.CATEGORY_OPENABLE);
                gal.setType("image/*");
                try {
                    if (p != null && p.isCaptureEnabled()) {
                        // <input capture> → doğrudan kamera
                        startActivityForResult(cam, PICK);
                    } else {
                        Intent ch = Intent.createChooser(gal, "Fotoğraf seç");
                        ch.putExtra(Intent.EXTRA_INITIAL_INTENTS, new Intent[]{ cam });
                        startActivityForResult(ch, PICK);
                    }
                } catch (Exception e) {
                    try { startActivityForResult(Intent.createChooser(gal, "Fotoğraf seç"), PICK); }
                    catch (Exception e2) { fileCb = null; return false; }
                }
                return true;
            }
        });
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        setContentView(web);
        hideBars();
        web.loadUrl("file:///android_asset/index.html");
    }

    private void hideBars() {
        Window w = getWindow();
        w.getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideBars();
    }

    // Geri tuşu: önce oyuna sorulur (menüyü kapat / duraklat), oyun "false" derse uygulama kapanır
    @Override
    public void onBackPressed() {
        if (web == null) { super.onBackPressed(); return; }
        web.evaluateJavascript("(window.onBack && window.onBack()) ? 'ok' : 'exit'", value -> {
            if (value == null || !value.contains("ok")) finish();
        });
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req == PICK && fileCb != null) {
            Uri[] r = null;
            if (res == RESULT_OK && data != null) {
                if (data.getData() != null) r = new Uri[]{ data.getData() };
                else if (data.getExtras() != null && data.getExtras().get("data") instanceof Bitmap) {
                    // Kamera küçük önizleme döndürdü: geçici dosyaya yaz
                    try {
                        Bitmap bmp = (Bitmap) data.getExtras().get("data");
                        File out = new File(getCacheDir(), "kamera_" + System.currentTimeMillis() + ".jpg");
                        FileOutputStream fo = new FileOutputStream(out);
                        bmp.compress(Bitmap.CompressFormat.JPEG, 92, fo);
                        fo.close();
                        r = new Uri[]{ Uri.fromFile(out) };
                    } catch (Exception e) { r = null; }
                }
            }
            fileCb.onReceiveValue(r);
            fileCb = null;
        }
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (web != null) web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
    }
}
