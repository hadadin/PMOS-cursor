Set sh = CreateObject("WScript.Shell")
scriptDir = CreateObject("Scripting.FileSystemObject").GetParentFolderName(WScript.ScriptFullName)
bat = scriptDir & "\stop-dashboard.bat"
sh.Run """" & bat & """", 0, False
MsgBox "PM OS dashboard stopped.", vbInformation, "PM OS"
