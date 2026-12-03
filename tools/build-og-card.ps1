# Created By/Date: Claude Opus 5 / 2026-12-03
# build-og-card.ps1
# Composes public/assets/img/og-card.jpg, the 1200x630 social share card,
# from the real EP cover plus brand type. Run it after changing the cover
# or the card copy. Needs Windows (System.Drawing) and Georgia + Segoe UI,
# which are the fallbacks in the site's own font stacks.
# Input:  public/assets/img/cover-hold-on-to-love.jpg
# Output: public/assets/img/og-card.jpg, plus measured widths to stdout
# Sample call: pwsh -NoProfile -File tools/build-og-card.ps1

Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'

$root = 'C:\dev\Websites\brendareynoldsmusic\public\assets\img'
$out  = Join-Path $root 'og-card.jpg'

# Brand palette, lifted from site.css custom properties.
$ink        = [System.Drawing.Color]::FromArgb(0x12,0x0F,0x0C)  # --ink
$cream      = [System.Drawing.Color]::FromArgb(0xF5,0xF1,0xE8)  # --cream
$gold       = [System.Drawing.Color]::FromArgb(0xD4,0xA2,0x4C)  # --gold
$goldBright = [System.Drawing.Color]::FromArgb(0xE8,0xBC,0x6E)  # --gold-bright
$muted      = [System.Drawing.Color]::FromArgb(0xBD,0xB3,0xA6)  # --muted

$W = 1200; $H = 630

$bmp = New-Object System.Drawing.Bitmap($W, $H)
$g   = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode  = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode      = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.PixelOffsetMode    = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.TextRenderingHint  = [System.Drawing.Text.TextRenderingHint]::AntiAlias

$g.Clear($ink)

# Warm glow behind the cover, echoing the stage lighting the site is built on.
$glowPath = New-Object System.Drawing.Drawing2D.GraphicsPath
$glowPath.AddEllipse(-180, -220, 900, 900)
$glow = New-Object System.Drawing.Drawing2D.PathGradientBrush($glowPath)
$glow.CenterColor = [System.Drawing.Color]::FromArgb(46, 0xD4, 0xA2, 0x4C)
$glow.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 0xD4, 0xA2, 0x4C))
$g.FillPath($glow, $glowPath)
$glow.Dispose(); $glowPath.Dispose()

# ---- cover art -----------------------------------------------------------
# Source is 499x501, so hold the aspect rather than squashing it to a square.
$cover = [System.Drawing.Image]::FromFile((Join-Path $root 'cover-hold-on-to-love.jpg'))
$cH = 486
$cW = [int][Math]::Round($cH * $cover.Width / $cover.Height)
$cX = 72; $cY = [int](($H - $cH) / 2)

$shadow = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(90, 0, 0, 0))
$g.FillRectangle($shadow, $cX + 8, $cY + 12, $cW, $cH)
$shadow.Dispose()

$g.DrawImage($cover, $cX, $cY, $cW, $cH)
$pen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(70, 0xF5, 0xF1, 0xE8), 1)
$g.DrawRectangle($pen, $cX, $cY, $cW, $cH)
$pen.Dispose()
$cover.Dispose()

# ---- right-hand column ---------------------------------------------------
$tX = $cX + $cW + 66
$avail = $W - $tX - 72

$fEyebrow = New-Object System.Drawing.Font('Segoe UI', 14, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Point)
$fName    = New-Object System.Drawing.Font('Georgia', 38, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Point)
$fTitle   = New-Object System.Drawing.Font('Georgia', 26, [System.Drawing.FontStyle]::Italic, [System.Drawing.GraphicsUnit]::Point)
$fMeta    = New-Object System.Drawing.Font('Segoe UI', 13, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Point)

$bEyebrow = New-Object System.Drawing.SolidBrush($gold)
$bCream   = New-Object System.Drawing.SolidBrush($cream)
$bTitle   = New-Object System.Drawing.SolidBrush($goldBright)
$bMuted   = New-Object System.Drawing.SolidBrush($muted)

# Letter-spaced small caps; GDI+ has no tracking, so advance per glyph.
function Write-Tracked($graphics, $text, $font, $brush, $x, $y, $track) {
  $cx = $x
  foreach ($ch in $text.ToCharArray()) {
    $s = [string]$ch
    if ($s -eq ' ') {
      # GenericTypographic reports a lone space as ~0 wide; measure it in
      # context instead so the word gap survives per-glyph drawing.
      $cx += $graphics.MeasureString('n n', $font, 0, [System.Drawing.StringFormat]::GenericTypographic).Width -
             $graphics.MeasureString('nn',  $font, 0, [System.Drawing.StringFormat]::GenericTypographic).Width + $track
      continue
    }
    $graphics.DrawString($s, $font, $brush, $cx, $y)
    $w = $graphics.MeasureString($s, $font, 0, [System.Drawing.StringFormat]::GenericTypographic).Width
    $cx += $w + $track
  }
  return $cx
}

$fmt = [System.Drawing.StringFormat]::GenericTypographic
$dot = [char]0x00B7

$nameH  = $g.MeasureString('Brenda Reynolds', $fName, 0, $fmt).Height
$titleH = $g.MeasureString('Hold On To Love', $fTitle, 0, $fmt).Height
$metaH  = $g.MeasureString('EP', $fMeta, 0, $fmt).Height
$eyeH   = $g.MeasureString('A', $fEyebrow, 0, $fmt).Height

# Stack the block, then centre it against the cover.
$gapEyebrow = 14; $gapRule = 26; $ruleH = 3; $gapTitle = 24; $gapMeta = 22
$blockH = $eyeH + $gapEyebrow + $nameH + $gapRule + $ruleH + $gapTitle + $titleH + $gapMeta + $metaH
$y = [float](($H - $blockH) / 2)

Write-Tracked $g "SOUL  $dot  SMOOTH JAZZ" $fEyebrow $bEyebrow $tX $y 2.2 | Out-Null
$y += $eyeH + $gapEyebrow

$g.DrawString('Brenda Reynolds', $fName, $bCream, $tX, $y, $fmt)
$y += $nameH + $gapRule

$ruleBrush = New-Object System.Drawing.SolidBrush($gold)
$g.FillRectangle($ruleBrush, $tX, $y, 72, $ruleH)
$ruleBrush.Dispose()
$y += $ruleH + $gapTitle

$g.DrawString('Hold On To Love', $fTitle, $bTitle, $tX, $y, $fmt)
$y += $titleH + $gapMeta

$g.DrawString("EP  $dot  Produced by Bob Baldwin", $fMeta, $bMuted, $tX, $y, $fmt)

# Report widths so overflow is caught rather than guessed at.
$wName  = $g.MeasureString('Brenda Reynolds', $fName, 0, $fmt).Width
$wTitle = $g.MeasureString('Hold On To Love', $fTitle, 0, $fmt).Width
$wMeta  = $g.MeasureString("EP  $dot  Produced by Bob Baldwin", $fMeta, 0, $fmt).Width
"column x=$tX available=$avail"
"  name  $([int]$wName)px $(if($wName -le $avail){'fits'}else{'OVERFLOW'})"
"  title $([int]$wTitle)px $(if($wTitle -le $avail){'fits'}else{'OVERFLOW'})"
"  meta  $([int]$wMeta)px $(if($wMeta -le $avail){'fits'}else{'OVERFLOW'})"
"  block height $([int]$blockH)px, cover $cW x $cH at $cX,$cY"

foreach ($o in @($fEyebrow,$fName,$fTitle,$fMeta,$bEyebrow,$bCream,$bTitle,$bMuted)) { $o.Dispose() }

# ---- save ----------------------------------------------------------------
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, 92)
$bmp.Save($out, $codec, $ep)
$g.Dispose(); $bmp.Dispose()

$fi = Get-Item $out
"saved $($fi.FullName)  $([int]($fi.Length/1024)) KB"
