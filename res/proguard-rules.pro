-keep class * extends org.apache.cordova.CordovaPlugin {
    <init>();
}
-keep class org.apache.cordova.engine.SystemWebViewEngine {
    public <init>(android.content.Context, org.apache.cordova.CordovaPreferences);
}