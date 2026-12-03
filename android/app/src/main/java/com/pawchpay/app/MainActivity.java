package com.pawchpay.app;

import android.os.Bundle;
import android.app.AlertDialog;

import androidx.activity.OnBackPressedCallback;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private boolean exitDialogShowing = false;
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // The packaged screens own navigation; WebView history is not screen history.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (exitDialogShowing || getBridge() == null) return;
                getBridge().getWebView().evaluateJavascript(
                    "typeof window.handleAndroidBack === 'function' && window.handleAndroidBack()",
                    result -> {
                        if (!"true".equals(result) || exitDialogShowing || isFinishing()) return;
                        exitDialogShowing = true;
                        AlertDialog dialog = new AlertDialog.Builder(MainActivity.this)
                            .setTitle("Exit PawchPay?")
                            .setMessage("Do you want to close PawchPay?")
                            .setNegativeButton("Stay", (d, which) -> d.dismiss())
                            .setPositiveButton("Exit", (d, which) -> finish())
                            .create();
                        dialog.setOnDismissListener(d -> exitDialogShowing = false);
                        dialog.show();
                    }
                );
            }
        });
    }
}
