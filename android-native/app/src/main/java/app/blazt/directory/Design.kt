package app.blazt.directory

import android.content.Context
import android.graphics.*
import android.graphics.drawable.GradientDrawable
import android.view.View

class Palette(val dark: Boolean) {
    val bg = color(if (dark) "#090B14" else "#F4F2FA")
    val surface = color(if (dark) "#171A2B" else "#FFFFFF")
    val text = color(if (dark) "#EDF5F7" else "#152B36")
    val muted = color(if (dark) "#A5BAC4" else "#506572")
    val accent = color(if (dark) "#8B5CF6" else "#6341C8")
    val line = color(if (dark) "#292D45" else "#DCE5E9")
    val hero = color("#090B14")
    val glow = color("#8B5CF6")
    fun shape(c: Int, radius: Float, stroke: Boolean = false) = GradientDrawable().apply {
        setColor(c); cornerRadius = radius
        if (stroke) setStroke(1, line)
    }
    companion object { fun color(s: String) = Color.parseColor(s) }
}

/** Shared vector mark and navigation symbols, drawn at device resolution. */
class SymbolView(context: Context, private val symbol: String, private val ink: Int,
                 private val secondary: Int = ink) : View(context) {
    private val p = Paint(Paint.ANTI_ALIAS_FLAG)
    private fun path(c: Canvas, vararg points: Float) {
        val path = Path().apply {
            moveTo(points[0], points[1])
            var i = 2
            while (i < points.size) { lineTo(points[i], points[i + 1]); i += 2 }
        }
        c.drawPath(path, p)
    }
    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)
        val size = minOf(width, height).toFloat()
        canvas.save()
        canvas.translate((width-size)/2, (height-size)/2)
        canvas.scale(size/32, size/32)
        p.color = ink
        p.style = Paint.Style.FILL
        if (symbol == "brand") {
            canvas.scale(32f / 108f, 32f / 108f)
            val front = Path().apply {
                moveTo(54f,18f); cubicTo(59f,33f,76f,38f,79f,55f)
                cubicTo(84f,73f,70f,88f,54f,89f); cubicTo(35f,88f,25f,74f,28f,59f)
                cubicTo(30f,47f,39f,40f,44f,32f); cubicTo(42f,47f,47f,51f,50f,54f)
                cubicTo(57f,43f,57f,32f,54f,18f); close()
            }
            canvas.drawPath(front, p)
            p.color = secondary
            val side = Path().apply {
                moveTo(55f,55f); cubicTo(61f,65f,67f,69f,66f,76f)
                cubicTo(65f,83f,60f,87f,53f,88f); cubicTo(45f,86f,41f,80f,43f,74f)
                cubicTo(45f,68f,51f,64f,55f,55f); close()
            }
            canvas.drawPath(side, p)
        } else {
            p.style = Paint.Style.STROKE; p.strokeWidth = 2f
            p.strokeCap = Paint.Cap.ROUND; p.strokeJoin = Paint.Join.ROUND
            when(symbol) {
                "home" -> path(canvas,4f,15f,16f,5f,28f,15f,25f,15f,25f,27f,19f,27f,19f,19f,13f,19f,13f,27f,7f,27f,7f,15f)
                "search" -> { canvas.drawCircle(13f,13f,8f,p); path(canvas,19f,19f,27f,27f) }
                "heart" -> { val h=Path().apply { moveTo(16f,27f); cubicTo(12f,23f,4f,18f,4f,11f); cubicTo(4f,4f,12f,3f,16f,10f); cubicTo(20f,3f,28f,4f,28f,11f); cubicTo(28f,18f,20f,24f,16f,27f) }; canvas.drawPath(h,p) }
                "partners" -> { canvas.drawRoundRect(4f,10f,17f,22f,5f,5f,p); canvas.drawRoundRect(15f,10f,28f,22f,5f,5f,p) }
                "person" -> { canvas.drawCircle(16f,10f,5f,p); canvas.drawArc(5f,17f,27f,35f,180f,180f,false,p) }
            }
        }
        canvas.restore()
    }
}


