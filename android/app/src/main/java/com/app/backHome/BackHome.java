package com.app.backHome;

//import android.content.Intent;
//import android.support.v4.app.ActivityCompat;
//
//import com.facebook.react.bridge.ReactApplicationContext;
//import com.facebook.react.bridge.ReactContextBaseJavaModule;
//import com.facebook.react.bridge.ReactMethod;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReactContextBaseJavaModule;

/**
 * Created by yjq on 2017/5/8.
 */

public class BackHome extends ReactContextBaseJavaModule {
    public BackHome(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return "BackHome";
    }

    @ReactMethod
    public void go() {
        Activity currentActivity = getCurrentActivity();

        if (currentActivity == null) {
//            cb.invoke(false);
            return;
        }
        try {
            //启动一个意图,回到桌面
            Intent backHome = new Intent(Intent.ACTION_MAIN);
            backHome.addCategory(Intent.CATEGORY_HOME);
            currentActivity.startActivity(backHome);

//            currentActivity.startActivity(new Intent(android.provider.Settings.ACTION_APPLICATION_DETAILS_SETTINGS,packageURI));
//            cb.invoke(true);
        } catch (Exception e) {
//            cb.invoke(e.getMessage());
        }

    }


}