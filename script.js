const $ = (s) => document.querySelector(s);
const canvas = $("#wishCanvas");
const ctx = canvas.getContext("2d");
const originalArt = new Image();
originalArt.src = "Post.jpg";
let selectedTemplate = "classic";
let currentLang = "en";
let generated = false;

const translations = {
 en:{eyebrow:"A NEW BEGINNING • 2027",heroTitle:'A season of <em>joy,</em><br>hope & togetherness.',heroText:"Celebrate the Sinhala and Tamil New Year. Create a wish, share the happiness, and welcome a beautiful new beginning.",createBtn:"Create your wish",heroArtTop:"THE SRI LANKAN NEW YEAR",countLabel:"COUNTING DOWN TO THE NEW YEAR",countTitle:"The celebration starts soon.",days:"DAYS",hours:"HOURS",minutes:"MINUTES",seconds:"SECONDS",countNote:"Countdown target: 14 April 2027 • Sri Lanka time (UTC+5:30)",makerEyebrow:"MAKE IT PERSONAL",makerTitle:"Your wish, your way.",makerText:"Add your name and a message. Choose a design and share your festive greeting.",nameLabel:"Your name",messageLabel:"Your message",includeWishLabel:"Include wish message on my card",wishSizeLabel:"Wish font size",nameSizeLabel:"Name font size",wishPositionLabel:"Wish vertical position (− up / + down)",namePositionLabel:"Name vertical position (− up / + down)",designLabel:"Choose a design",classic:"Classic",gold:"Golden",floral:"Floral",minimal:"Minimal",colorLabel:"Name colour",colorHint:"Pick a colour for your name",includeYear:"Include 2027 on my card",generate:"Generate wish card ✨",privacyHint:"Your card is created in your browser. Your name is not uploaded.",previewLabel:"LIVE PREVIEW",previewEmpty:"Your card will appear here",previewSub:"Enter your name and generate your greeting",download:"↓ Download PNG",share:"↗ Share",classicNote:"The Classic design uses the original Post.jpg artwork when available.",cultureEyebrow:"ROOTED IN TRADITION",cultureTitle:"Little moments. Big meaning.",cultureText:"A few much-loved traditions that make the New Year special.",c1Title:"Lighting the hearth",c1Text:"Families come together to light the hearth and begin the year with good wishes.",c2Title:"Boiling milk",c2Text:"The overflowing milk pot symbolises abundance, prosperity and a fresh start.",c3Title:"Sharing the meal",c3Text:"Traditional sweetmeats and a family meal bring loved ones around one table.",c4Title:"Paying respect",c4Text:"Offer betel, share blessings and strengthen bonds across generations.",nakathEyebrow:"PLAN YOUR CELEBRATION",nakathTitle:"New Year customs & nakath times",nakathText:"Official 2027 auspicious times will be added after they are announced by the relevant authorities. Check trusted official notices before planning rituals.",footerText:"Made to share a little more happiness this New Year.",donate:"Support this project",footerMade:"Made with care in Sri Lanka 🇱🇰",donateTitle:"Support my work",donateText:"If you enjoy this little project, you can support future updates with a small contribution.",donateScan:"Scan with your banking app or LANKAQR app.",greeting:"Wishing you peace, prosperity and happiness!",alertName:"Please enter your name first.",alertImage:"The original artwork is still loading. Please try again in a moment.",downloadName:"Avurudu_2027_Wish.png"},
 si:{eyebrow:"නව ආරම්භයක් • 2027",heroTitle:'සතුටේ <em>වසන්තය,</em><br>සෙනෙහස හා එකමුතුකම.',heroText:"සිංහල හා දෙමළ අලුත් අවුරුද්ද ආදරයෙන් සමරමු. ඔබේ සුබ පැතුම නිර්මාණය කර සතුට බෙදාගන්න.",createBtn:"ඔබේ සුබ පැතුම හදන්න",heroArtTop:"ශ්‍රී ලාංකීය අලුත් අවුරුද්ද",countLabel:"අලුත් අවුරුද්දට තව කොපමණද?",countTitle:"අවුරුදු සතුට ළඟදීම.",days:"දින",hours:"පැය",minutes:"මිනිත්තු",seconds:"තත්පර",countNote:"ඉලක්ක දිනය: 2027 අප්‍රේල් 14 • ශ්‍රී ලංකා වේලාව",makerEyebrow:"ඔබේම නිර්මාණයක්",makerTitle:"ඔබේ සුබ පැතුම, ඔබේ විදිහට.",makerText:"ඔබේ නම සහ පණිවිඩය ඇතුළත් කර කැමති නිර්මාණයක් තෝරන්න.",nameLabel:"ඔබේ නම",messageLabel:"ඔබේ සුබ පැතුම් පණිවිඩය",includeWishLabel:"කාඩ්පතට සුබ පැතුම් පණිවිඩය ඇතුළත් කරන්න",wishSizeLabel:"සුබ පැතුමේ අකුරු ප්‍රමාණය",nameSizeLabel:"නමේ අකුරු ප්‍රමාණය",wishPositionLabel:"සුබ පැතුමේ සිරස් පිහිටීම (− ඉහළට / + පහළට)",namePositionLabel:"නමේ සිරස් පිහිටීම (− ඉහළට / + පහළට)",designLabel:"නිර්මාණයක් තෝරන්න",classic:"සාම්ප්‍රදායික",gold:"රන්වන්",floral:"මල්",minimal:"සරල",colorLabel:"නමේ වර්ණය",colorHint:"නමට කැමති වර්ණයක් තෝරන්න",includeYear:"කාඩ්පතට 2027 ඇතුළත් කරන්න",generate:"සුබ පැතුම් කාඩ්පත හදන්න ✨",privacyHint:"කාඩ්පත ඔබේ browser එක තුළම නිර්මාණය වේ. නම upload කරන්නේ නැහැ.",previewLabel:"පෙරදසුන",previewEmpty:"ඔබේ කාඩ්පත මෙතැන පෙන්වයි",previewSub:"නම ඇතුළත් කර කාඩ්පත සාදන්න",download:"↓ PNG බාගන්න",share:"↗ බෙදාගන්න",classicNote:"සාම්ප්‍රදායික නිර්මාණය සඳහා පැරණි Post.jpg රූපය තිබේ නම් භාවිතා වේ.",cultureEyebrow:"අපේ සම්ප්‍රදාය",cultureTitle:"පුංචි චාරිත්‍ර. ලොකු අරුතක්.",cultureText:"අලුත් අවුරුද්දට අරුතක් එක් කරන ආදරණීය චාරිත්‍ර කිහිපයක්.",c1Title:"ලිප ගිනි මෙළවීම",c1Text:"පවුලේ අය එකතු වී සුබ මොහොතින් ලිප ගිනි මෙළවීමෙන් නව වසර අරඹති.",c2Title:"කිරි ඉතිරවීම",c2Text:"කිරි ඉතිරවීම සෞභාග්‍යය, සශ්‍රීකත්වය සහ නව ආරම්භයක් සංකේතවත් කරයි.",c3Title:"ආහාර බෙදාගැනීම",c3Text:"කැවිලි පෙවිලි සහ පවුලේ ආහාර වේලක් සමඟ ආදරණීයයන් එකට එක්වේ.",c4Title:"වැඩිහිටියන්ට ගරු කිරීම",c4Text:"බුලත් දී ආශීර්වාද ලබාගෙන පරම්පරා අතර බැඳීම් ශක්තිමත් කරගනිමු.",nakathEyebrow:"අවුරුද්ද සැලසුම් කරගන්න",nakathTitle:"අවුරුදු චාරිත්‍ර සහ නැකැත්",nakathText:"2027 වසරේ නිල නැකැත් වේලාවන් අදාළ බලධාරීන් විසින් ප්‍රකාශයට පත් කළ පසු මෙහි එක් කරනු ලැබේ. චාරිත්‍ර සැලසුම් කිරීමට පෙර නිල නිවේදන පරීක්ෂා කරන්න.",footerText:"මේ අලුත් අවුරුද්දේ සතුට තව ටිකක් බෙදාගන්න නිර්මාණය කළෙමු.",donate:"මෙම ව්‍යාපෘතියට සහාය වන්න",footerMade:"ශ්‍රී ලංකාවේ ආදරයෙන් නිමවන ලදී 🇱🇰",donateTitle:"මගේ වැඩකට සහාය වන්න",donateText:"මෙම කුඩා ව්‍යාපෘතිය ඔබට ප්‍රයෝජනවත් නම් ඉදිරි යාවත්කාලීන සඳහා සහාය විය හැකියි.",donateScan:"ඔබේ බැංකු යෙදුමෙන් හෝ LANKAQR මඟින් scan කරන්න.",greeting:"ඔබ සැමට සාමය, සෞභාග්‍යය හා සතුට පිරි සුබ අලුත් අවුරුද්දක් වේවා!",alertName:"කරුණාකර මුලින්ම ඔබේ නම ඇතුළත් කරන්න.",alertImage:"පැරණි රූපය තවම load වෙමින් පවතී. මොහොතකින් නැවත උත්සාහ කරන්න.",downloadName:"Suba_Aluth_Awruddak_2027.png"},
 ta:{eyebrow:"புதிய தொடக்கம் • 2027",heroTitle:'மகிழ்ச்சியின் <em>வசந்தம்,</em><br>நம்பிக்கையும் ஒற்றுமையும்.',heroText:"சிங்கள மற்றும் தமிழ் புத்தாண்டைக் கொண்டாடுங்கள். உங்கள் வாழ்த்தை உருவாக்கி மகிழ்ச்சியைப் பகிருங்கள்.",createBtn:"உங்கள் வாழ்த்தை உருவாக்குங்கள்",heroArtTop:"இலங்கையின் புத்தாண்டு",countLabel:"புத்தாண்டுக்கான கவுண்ட்டவுன்",countTitle:"கொண்டாட்டம் விரைவில் தொடங்கும்.",days:"நாட்கள்",hours:"மணி",minutes:"நிமிடங்கள்",seconds:"விநாடிகள்",countNote:"இலக்கு: 14 ஏப்ரல் 2027 • இலங்கை நேரம்",makerEyebrow:"உங்களுக்கென உருவாக்குங்கள்",makerTitle:"உங்கள் வாழ்த்து, உங்கள் பாணியில்.",makerText:"பெயரையும் செய்தியையும் சேர்த்து வடிவமைப்பைத் தேர்ந்தெடுக்கவும்.",nameLabel:"உங்கள் பெயர்",messageLabel:"உங்கள் வாழ்த்து செய்தி",includeWishLabel:"அட்டையில் வாழ்த்து செய்தியைச் சேர்க்கவும்",wishSizeLabel:"வாழ்த்து எழுத்தளவு",nameSizeLabel:"பெயர் எழுத்தளவு",wishPositionLabel:"வாழ்த்தின் செங்குத்து நிலை (− மேலே / + கீழே)",namePositionLabel:"பெயரின் செங்குத்து நிலை (− மேலே / + கீழே)",designLabel:"வடிவமைப்பைத் தேர்ந்தெடுக்கவும்",classic:"பாரம்பரியம்",gold:"தங்கம்",floral:"மலர்",minimal:"எளிமை",colorLabel:"பெயரின் நிறம்",colorHint:"பெயருக்கான நிறத்தைத் தேர்ந்தெடுக்கவும்",includeYear:"அட்டையில் 2027-ஐ சேர்க்கவும்",generate:"வாழ்த்து அட்டையை உருவாக்கு ✨",privacyHint:"அட்டை உங்கள் உலாவியிலேயே உருவாக்கப்படும். பெயர் பதிவேற்றப்படாது.",previewLabel:"முன்னோட்டம்",previewEmpty:"உங்கள் அட்டை இங்கே தோன்றும்",previewSub:"பெயரை உள்ளிட்டு வாழ்த்து அட்டையை உருவாக்கவும்",download:"↓ PNG பதிவிறக்கு",share:"↗ பகிர்",classicNote:"Classic வடிவமைப்பிற்கு அசல் Post.jpg படம் இருந்தால் பயன்படுத்தப்படும்.",cultureEyebrow:"பாரம்பரியத்தின் வேர்கள்",cultureTitle:"சிறிய தருணங்கள். பெரிய அர்த்தம்.",cultureText:"புத்தாண்டை சிறப்பாக்கும் சில அன்பான மரபுகள்.",c1Title:"அடுப்பு ஏற்றுதல்",c1Text:"குடும்பத்தினர் ஒன்றுகூடி அடுப்பை ஏற்றி நல்லாசியுடன் ஆண்டைத் தொடங்குவர்.",c2Title:"பால் பொங்குதல்",c2Text:"பால் பொங்குதல் செழிப்பு, வளம் மற்றும் புதிய தொடக்கத்தைக் குறிக்கிறது.",c3Title:"உணவைப் பகிர்தல்",c3Text:"பாரம்பரிய இனிப்புகளும் குடும்ப உணவும் அன்பானவர்களை ஒன்றிணைக்கின்றன.",c4Title:"மரியாதை செலுத்துதல்",c4Text:"வெற்றிலை வழங்கி ஆசிகளைப் பெற்று தலைமுறைகளின் உறவை வலுப்படுத்துவோம்.",nakathEyebrow:"கொண்டாட்டத்தைத் திட்டமிடுங்கள்",nakathTitle:"புத்தாண்டு மரபுகளும் நல்ல நேரங்களும்",nakathText:"2027 ஆம் ஆண்டுக்கான அதிகாரப்பூர்வ நல்ல நேரங்கள் சம்பந்தப்பட்ட அதிகாரிகளால் அறிவிக்கப்பட்ட பின்னர் சேர்க்கப்படும். சடங்குகளைத் திட்டமிடும் முன் அதிகாரப்பூர்வ அறிவிப்புகளைச் சரிபார்க்கவும்.",footerText:"இந்த புத்தாண்டில் இன்னும் கொஞ்சம் மகிழ்ச்சியைப் பகிர உருவாக்கப்பட்டது.",donate:"இந்தத் திட்டத்திற்கு ஆதரவு",footerMade:"இலங்கையில் அன்புடன் உருவாக்கப்பட்டது 🇱🇰",donateTitle:"எனது பணிக்கு ஆதரவு",donateText:"இந்தச் சிறிய திட்டம் உங்களுக்குப் பிடித்திருந்தால் அடுத்தடுத்த மேம்பாடுகளுக்கு ஆதரவு அளிக்கலாம்.",donateScan:"உங்கள் வங்கி அல்லது LANKAQR செயலி மூலம் ஸ்கேன் செய்யவும்.",greeting:"உங்களுக்கு அமைதி, செழிப்பு, மகிழ்ச்சி நிறைந்த இனிய புத்தாண்டு வாழ்த்துகள்!",alertName:"முதலில் உங்கள் பெயரை உள்ளிடவும்.",alertImage:"அசல் படம் இன்னும் ஏற்றப்படுகிறது. சிறிது நேரத்தில் மீண்டும் முயற்சிக்கவும்.",downloadName:"Tamil_New_Year_Wish_2027.png"}
};
function setLanguage(lang){currentLang=lang;document.documentElement.lang=lang;document.querySelectorAll("[data-i18n]").forEach(el=>{const value=translations[lang][el.dataset.i18n];if(value!==undefined)el.innerHTML=value});document.querySelectorAll(".lang-btn").forEach(b=>b.classList.toggle("active",b.dataset.lang===lang));}
document.querySelectorAll(".lang-btn").forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.lang)));
document.querySelectorAll(".template").forEach(b=>b.addEventListener("click",()=>{selectedTemplate=b.dataset.template;document.querySelectorAll(".template").forEach(x=>x.classList.toggle("active",x===b));if(generated)drawCard()}));
$("#wishForm").addEventListener("submit",e=>{e.preventDefault();if(!$("#nameInput").value.trim()){alert(translations[currentLang].alertName);return}drawCard()});
function roundedRect(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function drawCard(){
 const name=$("#nameInput").value.trim().slice(0,32);
 const includeWish=$("#includeWish").checked;
 const message=includeWish?($("#messageInput").value.trim()||translations[currentLang].greeting):"";
 const nameColor=$("#textColor").value;
 const wishSize=Number($("#wishSize").value), nameSize=Number($("#nameSize").value), year=$("#includeYear").checked;
 const wishOffset=Number($("#wishPosition").value), nameOffset=Number($("#namePosition").value);
 const w=canvas.width,h=canvas.height;
 ctx.clearRect(0,0,w,h);
 if(selectedTemplate==="classic"&&originalArt.complete&&originalArt.naturalWidth){
   ctx.drawImage(originalArt,0,0,w,h);
   const namePanel=drawTextPanel(name,w/2,1030+nameOffset,w-220,nameSize,nameColor,2);
   if(includeWish)drawTextPanel(message,w/2,{bottom:namePanel.top-22+wishOffset},w-220,wishSize,"#fff5d9",2);
   if(year){ctx.font="800 32px 'DM Sans',sans-serif";ctx.textAlign="center";ctx.fillStyle="#fff5d9";ctx.fillText("AVURUDU 2027",w/2,1250)}
 } else {
   drawPremiumCard(selectedTemplate,name,message,nameColor,wishSize,nameSize,year,includeWish,nameOffset,wishOffset);
 }
 canvas.classList.add("ready");
 $("#emptyPreview").style.display="none";
 $("#downloadBtn").disabled=false;
 $("#shareBtn").disabled=false;
 generated=true;
}
function roundedRect(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function drawTextPanel(text,x,centerY,maxWidth,fontSize,color,maxLines=3){
 const family=currentLang==="ta"?"'Noto Sans Tamil',sans-serif":currentLang==="si"?"'Noto Sans Sinhala',sans-serif":"'DM Sans','Noto Sans Sinhala','Noto Sans Tamil',sans-serif";
 ctx.font=`700 ${fontSize}px ${family}`;
 const words=String(text).trim().split(/\s+/).filter(Boolean);
 const lines=[];let line="";
 for(const word of words){
   const candidate=line?line+" "+word:word;
   if(ctx.measureText(candidate).width>maxWidth&&line){lines.push(line);line=word}else line=candidate;
 }
 if(line)lines.push(line);
 const visibleLines=lines.slice(0,maxLines);
 if(!visibleLines.length)return null;
 const lineHeight=fontSize*1.32;
 const textHeight=visibleLines.length*lineHeight;
 const measuredWidth=Math.max(...visibleLines.map(part=>ctx.measureText(part).width));
 const panelWidth=Math.min(maxWidth+64,measuredWidth+88);
 const panelHeight=textHeight+54;
 const panelX=Math.max(36,Math.min(canvas.width-panelWidth-36,x-panelWidth/2));
 const requestedTop=typeof centerY==="object"?centerY.bottom-panelHeight:centerY-panelHeight/2;
 const panelY=Math.max(36,Math.min(canvas.height-panelHeight-36,requestedTop));
 const textCenterY=panelY+panelHeight/2;
 ctx.save();
 ctx.fillStyle="rgba(0,0,0,.68)";
 roundedRect(ctx,panelX,panelY,panelWidth,panelHeight,28);
 ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle=color;
 visibleLines.forEach((part,i)=>ctx.fillText(part,x,textCenterY-textHeight/2+lineHeight*(i+.5),maxWidth));
 ctx.restore();
 return {top:panelY,bottom:panelY+panelHeight,height:panelHeight};
}
function drawPremiumCard(style,name,message,nameColor,wishSize,nameSize,year,includeWish,nameOffset,wishOffset){
 const w=canvas.width,h=canvas.height;
 const themes={
  gold:{a:"#10271c",b:"#31563a",accent:"#e8c77c",ink:"#fff4d8",panel:"rgba(5,24,15,.58)"},
  floral:{a:"#18372b",b:"#657a50",accent:"#f0d49a",ink:"#fff6df",panel:"rgba(17,43,31,.55)"},
  minimal:{a:"#f4ecd8",b:"#e2d2ae",accent:"#8c6330",ink:"#294432",panel:"rgba(255,251,239,.68)"}
 };
 const t=themes[style]||themes.gold;
 const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,t.a);g.addColorStop(1,t.b);ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 // Elegant double frame and corner ornaments
 ctx.strokeStyle=t.accent;ctx.lineWidth=5;ctx.strokeRect(42,42,w-84,h-84);ctx.lineWidth=2;ctx.strokeRect(65,65,w-130,h-130);
 ctx.globalAlpha=.35;ctx.lineWidth=3;
 for(let i=0;i<4;i++){ctx.save();ctx.translate(i%2?w-105:105,i<2?105:h-105);ctx.rotate((i%2?1:-1)*(i<2?1:-1)*Math.PI/4);ctx.strokeRect(-35,-35,70,70);ctx.restore()}
 ctx.globalAlpha=1;
 // Decorative sunburst and leaf-like accents
 ctx.textAlign="center";ctx.fillStyle=t.accent;ctx.font="112px Georgia,serif";ctx.fillText(style==="floral"?"❀":"✺",w/2,245);
 ctx.font="700 30px 'DM Sans',sans-serif";ctx.fillText("SINHALA & TAMIL NEW YEAR",w/2,320);
 if(currentLang==="ta"){ctx.font="600 40px 'Noto Sans Tamil',sans-serif";ctx.fillStyle=t.ink;ctx.fillText("இனிய புத்தாண்டு வாழ்த்துகள்",w/2,395)}
 else {ctx.font="600 42px 'Noto Sans Sinhala',sans-serif";ctx.fillStyle=t.ink;ctx.fillText("සුබ අලුත් අවුරුද්දක් වේවා!",w/2,400)}
 // Stack the optional wish immediately above the name; each dark panel hugs its text.
 const namePanel=drawTextPanel(name,w/2,1030+nameOffset,w-300,nameSize,nameColor,2);
 if(includeWish)drawTextPanel(message,w/2,{bottom:namePanel.top-22+wishOffset},w-310,wishSize,t.ink,3);
 if(year){ctx.fillStyle=t.accent;ctx.font="800 78px 'DM Sans',sans-serif";ctx.textAlign="center";ctx.fillText("2027",w/2,1250)}
 ctx.fillStyle=t.ink;ctx.font="500 20px 'DM Sans',sans-serif";ctx.textAlign="center";ctx.fillText("SRI LANKA  •  NEW BEGINNINGS",w/2,1310);
}
["wishSize","nameSize","wishPosition","namePosition"].forEach(id=>$("#"+id).addEventListener("input",()=>{
 const value=Number($("#"+id).value);
 $("#"+id+"Value").textContent=value+" px";
 if(generated)drawCard();
}));
function syncWishControls(){
 const enabled=$("#includeWish").checked;
 $("#messageInput").disabled=!enabled;
 $("#wishSize").disabled=!enabled;
 $("#wishPosition").disabled=!enabled;
}
$("#includeWish").addEventListener("change",()=>{syncWishControls();if(generated)drawCard()});
syncWishControls();
$("#downloadBtn").addEventListener("click",()=>{if(!generated)return;const a=document.createElement("a");a.download=translations[currentLang].downloadName;a.href=canvas.toDataURL("image/png");a.click()});
$("#shareBtn").addEventListener("click",async()=>{if(!generated)return;canvas.toBlob(async blob=>{if(!blob)return;const file=new File([blob],translations[currentLang].downloadName,{type:"image/png"});try{if(navigator.canShare?.({files:[file]}))await navigator.share({files:[file],title:"Avurudu 2027",text:translations[currentLang].greeting});else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=file.name;a.click();URL.revokeObjectURL(a.href)}}catch(err){if(err.name!=="AbortError")console.error(err)}}, "image/png")});
const target=new Date("2027-04-14T15:29:00+05:30").getTime();
function countdown(){let diff=Math.max(0,target-Date.now());const d=Math.floor(diff/86400000);diff%=86400000;const h=Math.floor(diff/3600000);diff%=3600000;const m=Math.floor(diff/60000);const s=Math.floor(diff/1000)%60;$("#days").textContent=String(d).padStart(3,"0");$("#hours").textContent=String(h).padStart(2,"0");$("#minutes").textContent=String(m).padStart(2,"0");$("#seconds").textContent=String(s).padStart(2,"0")}
countdown();setInterval(countdown,1000);
const modal=$("#donate-modal");$("#donate-btn").addEventListener("click",()=>{modal.classList.add("show");modal.setAttribute("aria-hidden","false")});function closeDonate(){modal.classList.remove("show");modal.setAttribute("aria-hidden","true")}$("#close-modal").addEventListener("click",closeDonate);modal.addEventListener("click",e=>{if(e.target===modal)closeDonate()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDonate()});
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("service-worker.js").catch(err=>console.warn("Service worker registration failed",err)));
