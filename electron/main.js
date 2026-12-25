const {app,BrowserWindow}=require('electron');const path=require('path');
app.whenReady().then(()=>{const w=new BrowserWindow({width:1100,height:800,autoHideMenuBar:true});w.loadFile(path.join(__dirname,'..','src','index.html'));});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
