' Double-click this file to start the dashboard with no console window.
Set sh = CreateObject("WScript.Shell")
scriptDir = CreateObject("Scripting.FileSystemObject").GetParentFolderName(WScript.ScriptFullName)
bat = scriptDir & "\open-dashboard.bat"
sh.Run """" & bat & """", 0, False
