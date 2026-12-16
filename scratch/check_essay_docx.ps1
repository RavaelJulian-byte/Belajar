Add-Type -AssemblyName System.IO.Compression.FileSystem
$out = 'c:\Users\Ravael\Downloads\BelajarPemdas\Soal_Jawaban_Essay_UAS_STP_1_Halaman_2_Kolom.docx'
if (Test-Path $out) { Remove-Item $out }
[System.IO.Compression.ZipFile]::CreateFromDirectory('c:\Users\Ravael\Downloads\BelajarPemdas\scratch\docx_essay_build', $out)
$w = New-Object -ComObject Word.Application
$w.Visible = $false
$doc = $w.Documents.Open($out, $false, $true)
$pages = $doc.ComputeStatistics(2)
Write-Output "Word opened OK! Pages: $pages"
$doc.Close($false)
$w.Quit()
