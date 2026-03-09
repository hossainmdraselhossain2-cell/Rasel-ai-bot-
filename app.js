function analyze(){

let c1=document.getElementById("c1").value;
let c2=document.getElementById("c2").value;
let c3=document.getElementById("c3").value;

let candleNo=document.getElementById("candleno").value;

let strategy="";
let signal="";
let explanation="";
let tradeTime="1 Minute";



if(c1=="green" && c2=="green" && c3=="red"){

strategy="Strategy 9";
signal="BUY";

explanation="দুইটি সবুজ ক্যান্ডেলের পরে একটি লাল ক্যান্ডেল আগের দুই ক্যান্ডেলের নিচে ক্লোজ করে। এরপর মার্কেট উপরে যেতে পারে।";

}


else if(c1=="red" && c2=="red" && c3=="green"){

strategy="Strategy 10";
signal="SELL";

explanation="দুইটি লাল ক্যান্ডেলের পরে একটি সবুজ ক্যান্ডেল আগের দুই ক্যান্ডেলের উপরে ক্লোজ করে। এরপর মার্কেট নিচে যেতে পারে।";

}


else if(c1=="red" && c2=="red" && c3=="red"){

strategy="Strategy 3";
signal="BUY";

explanation="টানা লাল ক্যান্ডেলের পরে মার্কেট উপরে যেতে পারে।";

}


else if(c1=="green" && c2=="green" && c3=="green"){

strategy="Strategy 4";
signal="SELL";

explanation="টানা সবুজ ক্যান্ডেলের পরে মার্কেট নিচে যেতে পারে।";

}

else{

strategy="No Strategy";
signal="No Signal";
explanation="এই প্যাটার্ন কোন স্ট্রাটেজির সাথে মেলেনি।";

}



document.getElementById("result").innerHTML=

"Time Frame: 1 Minute <br><br>"+
"Candle Number: "+candleNo+"<br><br>"+
"Detected Strategy: "+strategy+"<br><br>"+
"Signal: "+signal+"<br><br>"+
"Trade Time: "+tradeTime+" Candle <br><br>"+
"Explanation: "+explanation;



let text=

"Time frame one minute. "+
"Candle number "+candleNo+". "+
"Detected "+strategy+". "+
"Signal "+signal+". "+
"Take trade for one minute candle. "+
explanation;

let speech=new SpeechSynthesisUtterance(text);

speech.lang="bn-BD";

speech.rate=1;

speechSynthesis.speak(speech);

}