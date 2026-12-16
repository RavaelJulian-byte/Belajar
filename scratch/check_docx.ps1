Add-Type -AssemblyName System.IO.Compression.FileSystem
$p = 'c:\Users\Ravael\Downloads\BelajarPemdas\Cheat_Sheet_UAS_STP_1_Lembar_A4.docx'
$z = [System.IO.Compression.ZipFile]::OpenRead($p)
$z.Entries | Select-Object FullName, Length
$z.Dispose()
try {
  $w = New-Object -ComObject Word.Application
  $w.Visible = $false
  $doc = $w.Documents.Open($p, $false, $true)
  $pages = $doc.ComputeStatistics(2) # wdStatisticPages
  Write-Output "Word opened OK! Pages: $pages"
  $doc.Close($false)
  $w.Quit()
} catch {
  Write-Output "Word COM check skipped: $($_.Exception.Message)"
}
