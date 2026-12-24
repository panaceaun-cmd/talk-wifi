package org.webrtc;

import android.opengl.GLES20;

/** Рисует видео собеседника с настройкой цвета: насыщенность, яркость, контраст (то же, что фильтр в renderer/style.css). Меняется только картинка на этом экране. */
public class ColorDrawer extends GlGenericDrawer {
    public static volatile float sat = 1.25f, bri = 1f, con = 1.05f;
    private static final String FRAGMENT =
        "uniform float uSat;\nuniform float uBri;\nuniform float uCon;\n"
        + "void main() {\n"
        + "  vec3 c = clamp(sample(tc).rgb, 0.0, 1.0);\n"
        + "  float y = dot(c, vec3(0.213, 0.715, 0.072));\n"
        + "  c = clamp(mix(vec3(y), c, uSat), 0.0, 1.0) * uBri;\n"
        + "  gl_FragColor = vec4(clamp((c - 0.5) * uCon + 0.5, 0.0, 1.0), 1.0);\n"
        + "}\n";
    private static class Callbacks implements GlGenericDrawer.ShaderCallbacks {
        private int s, b, c;
        @Override public void onNewShader(GlShader shader) { s = shader.getUniformLocation("uSat"); b = shader.getUniformLocation("uBri"); c = shader.getUniformLocation("uCon"); }
        @Override public void onPrepareShader(GlShader shader, float[] texMatrix, int frameWidth, int frameHeight, int viewportWidth, int viewportHeight) {
            GLES20.glUniform1f(s, sat); GLES20.glUniform1f(b, bri); GLES20.glUniform1f(c, con);
        }
    }
    public ColorDrawer() { super(FRAGMENT, new Callbacks()); }
}
