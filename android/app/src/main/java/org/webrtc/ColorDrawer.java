package org.webrtc;

import android.opengl.GLES20;
import android.opengl.Matrix;

/** Рисует видео собеседника: цвет (насыщенность, яркость, контраст — то же, что фильтр в renderer/style.css) и увеличение. Меняется только картинка на этом экране. */
public class ColorDrawer extends GlGenericDrawer {
    public static volatile float sat = 1.25f, bri = 1f, con = 1.05f;
    /** Чужой экран показываем как есть, цвета не меняем. */
    public volatile boolean plain = false;
    /** Увеличение: масштаб, сдвиг середины (доли окна, вверх — плюс) и половина картинки по ширине и высоте (в долях видимой части): за её краем рисуем чёрное. */
    private volatile float[] view = {1f, 0f, 0f, 0.5f, 0.5f};
    public void setView(float s, float ox, float oy, float hx, float hy) { view = new float[]{s, ox, oy, hx, hy}; }

    private static final String FRAGMENT =
        "uniform float uSat;\nuniform float uBri;\nuniform float uCon;\nuniform vec2 uView;\nuniform vec3 uZoom;\nuniform vec2 uHalf;\n"
        + "void main() {\n"
        + "  vec2 p = abs((gl_FragCoord.xy / uView - 0.5) / uZoom.x + uZoom.yz);\n"
        + "  if (p.x > uHalf.x || p.y > uHalf.y) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }\n"
        + "  vec3 c = clamp(sample(tc).rgb, 0.0, 1.0);\n"
        + "  float y = dot(c, vec3(0.213, 0.715, 0.072));\n"
        + "  c = clamp(mix(vec3(y), c, uSat), 0.0, 1.0) * uBri;\n"
        + "  gl_FragColor = vec4(clamp((c - 0.5) * uCon + 0.5, 0.0, 1.0), 1.0);\n"
        + "}\n";
    private static class Callbacks implements GlGenericDrawer.ShaderCallbacks {
        ColorDrawer d; private int s, b, c, v, z, h;
        @Override public void onNewShader(GlShader shader) {
            s = shader.getUniformLocation("uSat"); b = shader.getUniformLocation("uBri"); c = shader.getUniformLocation("uCon");
            v = shader.getUniformLocation("uView"); z = shader.getUniformLocation("uZoom"); h = shader.getUniformLocation("uHalf");
        }
        @Override public void onPrepareShader(GlShader shader, float[] texMatrix, int frameWidth, int frameHeight, int viewportWidth, int viewportHeight) {
            boolean p = d.plain; float[] w = d.now;
            GLES20.glUniform1f(s, p ? 1f : sat); GLES20.glUniform1f(b, p ? 1f : bri); GLES20.glUniform1f(c, p ? 1f : con);
            GLES20.glUniform2f(v, Math.max(1, viewportWidth), Math.max(1, viewportHeight)); GLES20.glUniform3f(z, w[0], w[1], w[2]); GLES20.glUniform2f(h, w[3], w[4]);
        }
    }
    private float[] now = view;                                  // одно и то же увеличение для матрицы и для краёв кадра
    private final float[] zoom = new float[16], out = new float[16];
    private ColorDrawer(Callbacks cb) { super(FRAGMENT, cb); cb.d = this; }
    public ColorDrawer() { this(new Callbacks()); }
    private float[] zoomed(float[] tex) {
        now = view; float s = now[0]; Matrix.setIdentityM(zoom, 0);
        zoom[0] = 1 / s; zoom[5] = 1 / s; zoom[12] = 0.5f - 0.5f / s + now[1]; zoom[13] = 0.5f - 0.5f / s + now[2];
        Matrix.multiplyMM(out, 0, tex, 0, zoom, 0); return out;
    }
    @Override public void drawOes(int id, float[] m, int fw, int fh, int x, int y, int w, int h) { super.drawOes(id, zoomed(m), fw, fh, x, y, w, h); }
    @Override public void drawRgb(int id, float[] m, int fw, int fh, int x, int y, int w, int h) { super.drawRgb(id, zoomed(m), fw, fh, x, y, w, h); }
    @Override public void drawYuv(int[] id, float[] m, int fw, int fh, int x, int y, int w, int h) { super.drawYuv(id, zoomed(m), fw, fh, x, y, w, h); }
}
