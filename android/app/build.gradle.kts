plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}
val appVersionName = (project.findProperty("appVersionName") as String?) ?: "0.15.0"
val appVersionCode = (project.findProperty("appVersionCode") as String?)?.toIntOrNull() ?: 200
val repoSlug = System.getenv("GITHUB_REPOSITORY") ?: ""            // «владелец/репозиторий»; в локальной сборке пусто
val hasKey = !System.getenv("KEYSTORE_FILE").isNullOrEmpty()

android {
    namespace = "com.talkwifi"
    compileSdk = 36
    defaultConfig { applicationId = "com.talkwifi"; minSdk = 24; targetSdk = 36; versionCode = appVersionCode; versionName = appVersionName
        if (project.findProperty("allowShots") != "1") ndk { abiFilters += listOf("arm64-v8a", "armeabi-v7a") }      // в выпусках только процессоры телефонов; проверочная сборка — и для эмулятора
        buildConfigField("boolean", "SHOTS", (project.findProperty("allowShots") == "1").toString())      // проверочная сборка: робот может дольше держать панель на экране
        buildConfigField("String", "UPDATE_REPO", "\"$repoSlug\"") }
    signingConfigs {
        create("release") {
            if (hasKey) { storeFile = file(System.getenv("KEYSTORE_FILE")); storePassword = System.getenv("KEYSTORE_PASSWORD"); keyAlias = System.getenv("KEY_ALIAS"); keyPassword = System.getenv("KEY_PASSWORD") }
        }
    }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
    kotlinOptions { jvmTarget = "17" }
    buildTypes {
        release {
            // R8 выбрасывает неиспользуемый код (меньше качать при обновлении). Имена не меняются: см. proguard-rules.pro.
            isMinifyEnabled = true; isShrinkResources = false
            // Без ключа из секретов GitHub подписываем отладочным ключом: APK ставится, но обновления поверх такой сборки не пройдут.
            signingConfig = signingConfigs.getByName(if (hasKey) "release" else "debug")
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
        }
    }
    buildFeatures { compose = true; buildConfig = true }
    packaging { jniLibs { useLegacyPackaging = true } }                // библиотеки внутри APK сжаты: файл обновления намного меньше
    lint { abortOnError = false; checkReleaseBuilds = false }
}
dependencies {
    implementation(platform("androidx.compose:compose-bom:2024.09.00"))
    implementation("androidx.compose.material3:material3")
    implementation("androidx.activity:activity-compose:1.9.2")
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("com.google.zxing:core:3.5.3")
    implementation("com.google.android.gms:play-services-code-scanner:16.1.0")
    implementation("com.google.android.gms:play-services-nearby:19.3.0")
    implementation("com.google.mlkit:translate:17.0.3")                 // перевод Google: языки скачиваются при первом использовании
    implementation("com.google.mlkit:language-id:17.0.6")
    implementation("com.google.ai.edge.litert:litert:1.4.0")            // поиск людей в игре: см. Finder.kt
    implementation("io.github.webrtc-sdk:android:125.6422.07")
}
