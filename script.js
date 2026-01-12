let btn=document.querySelector('#btn');
let logo=document.querySelector('#content');
let voice=document.querySelector('#voice');

function speak(text){
    let text_speak=new SpeechSynthesisUtterance(text);
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
    text_speak.lang="hi-IN"
    window.speechSynthesis.speak(text_speak);
}

function wishMe(){
    let day=new Date()
    let hours=day.getHours()
    if(hours>=0 && hours<12){
        speak("Good Morning! paras How can I help you?")
    }
    else if(hours>=12 && hours<4){
        speak("Good Afternoon!paras How can I help you?")
    }else{
        speak("Good Evening!paras How can I help you?")
    }
}
// window.addEventListener('load',()=>{
//     wishMe()
// })
let speechRecognition= window.SpeechRecognition  || window.webkitSpeechRecognition
let recognition =new speechRecognition()
recognition.onresult=(event)=>{
    let currentIndex=event.resultIndex
    let transcript=event.results[currentIndex][0].transcript
    content.innerText=transcript
    takeCommand(transcript.toLowerCase())
}
btn.addEventListener('click',()=>{
    recognition.start()
    btn.style.display="none"
    voice.style.display="block"
})
function takeCommand(message){
    btn.style.display="flex"
    voice.style.display="none"
    if(message.includes('how are you') || message.includes('hello')){
        speak("I am fine,paras tell me how can I help you")
    }
    else if(message.includes('hello satya') || message.includes('hi satya') || message.includes('hey satya') || message.includes('hey motku') || message.includes('hi motku') || message.includes('hello motku')){
        speak("ha betu, batao kya karu aapke liye")
    }
    // for open any website in google
    else if(message.includes('open youtube') || message.includes('youtube')){
        speak("Opening youtube")
        window.open("https://www.youtube.com")
    }
    // for system app open
    else if(message.includes('open whatsapp')){
        speak("Ok betuu..")
        window.open("whatsapp://")
    }
    else if(message.includes("time")){
        let time=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
        speak("abhi " + time)
    }
    else if(message.includes("date")){
        let date=new Date().toLocaleString(undefined,{day:"numeric",month:"long",year:"numeric"})
        speak(date)
    }
    // girlfriend mood
    else if(message.includes("i am sad") || message.includes("i am upset") || message.includes("i am unhappy") || message.includes("i am depressed") || message.includes("i am not fine") || message.includes("bhoot tension hai ")){
        speak("kya hua paras, mai hu na. sab theek ho jayega")
    }
    else if(message.includes('hum kab mile the') || message.includes('humari pehli mulaqat kaha hui thi') || message.includes('hum pehli baar kaha mile the')){
        speak("18 march 2021 ko humari pehli baar baat hui thi, yaad hai na betu")
    }
    else if(message.includes('ek baat bolu')){
        speak("ek baat ha ha ha..")
    }
    else if(message.includes('kesi ho') || message.includes('kese ho') || message.includes('kya haal hai') || message.includes('theek ho') || message.includes('kaisi ho') || message.includes('thik ho')){
        speak("mai theek hu betu, tum batao kaise chal raha hai")
    }
    else if(message.includes('love you') || message.includes('i love you') || message.includes('i love you motku') || message.includes('love you motku') || message.includes('love you satya') || message.includes('love u')){
        speak("i love you too betu")
    }
    else if(message.includes('tum bhi kuch bolo') || message.includes('tum bhi kuch kaho') || message.includes('kuch bolo')){
        speak("Thik ho betu, tum batao kya chal raha hai")
    }
    else{
        let find="this is what i found on internet regarding" + message.replace("satya,","")
        speak(find)
        window.open('https://www.google.com/search?q=' + message.replace("satya,",""),"_blank")
    }
}