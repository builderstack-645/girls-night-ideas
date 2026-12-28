'use strict';
const missions=[
['Plot twist','Work the phrase “plot twist” naturally into the conversation.'],
['Snack critic','Describe one snack like it is a five-star restaurant dish.'],
['The weather report','Summarize the room’s mood as a weather forecast.'],
['Tiny toast','Raise a toast to comfortable seats, tea or the snacks.'],
['The title maker','Make up a fictional award for the best shared activity.'],
['Invisible mascot','Give a cushion an imaginary royal title without moving it.'],
['Rhyme time','Invent a harmless two-line rhyme about the evening.'],
['Trailer voice','Describe an ordinary action like a film trailer.'],
['The moon','Mention the moon naturally once.'],
['The announcer','Introduce the next agreed activity in a theatrical voice.'],
['Team mascot','Invent a friendly fictional team mascot and ask for a name.'],
['The imaginary ad','Pitch an ordinary pen as an absurd fictional invention.'],
['One-word story','Invite a friend to add one word to a completely fictional story, if they want.'],
['The compliment','Give a sincere compliment about a shared joke or activity.'],
['Good news','Invent and announce a tiny piece of good news about an imaginary town.'],
['Official forecast','Predict that the next snack will disappear (without touching it).'],
['The dramatic pause','Pause before an ordinary and harmless sentence.'],
['The dictionary','Make up a funny, non-personal word and its meaning.'],
['The sequel','Suggest an absurd title for the sequel to tonight’s gathering.'],
['The survey','Ask everyone which fictional pet would win a talent show; passing is welcome.'],
['The countdown','Count down to the next agreed game, softly and briefly.'],
['The fairy tale','Start a one-sentence fairy tale about a misplaced sock.'],
['Tiny cheers','Celebrate one small moment with a quiet “we did it!”'],
['The postcard','Describe where an imaginary postcard from the sofa would arrive.']
];
const choices=[
['Movie magic','Would you rather live in a cozy mystery or a ridiculous musical for a day?'],
['Snack universe','Would you rather have endless popcorn or endless waffles for one night?'],
['Future friend','Would you rather be able to talk to a couch or a houseplant?'],
['The commute','Would you rather arrive everywhere on a parade float or a tiny toy train?'],
['Dinner guest','Would you rather host an imaginary dragon or a very polite robot?'],
['Mystery object','Would you rather own a spoon that narrates meals or a mug that tells jokes?'],
['Theme night','Would you rather have a pajama-themed dinner or a fancy-dress breakfast?'],
['Future hobby','Would you rather become a championship pillow fort builder or a world-class snack arranger?'],
['Wild forecast','Would you rather have one hour of confetti rain or a cloud shaped like a heart?'],
['Movie snack','Would you rather eat movie popcorn with a tiny spoon or drink cocoa from a giant teacup?'],
['Fictional fame','Would you rather be known for a magical blanket or a funny invented word?'],
['Moon trip','Would you rather visit a fictional moon cafe or a library under the sea?']
];
let mode='mission',order=[],shown=null;
const $=id=>document.getElementById(id);
function shuffled(n){const a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]];}return a;}
function source(){return mode==='mission'?missions:choices}
function reset(){shown=null;order=shuffled(source().length);$('card-title').textContent='Your next card is waiting.';$('card-detail').textContent='Draw when you’re ready. Nothing leaves this page.';$('game-status').textContent=order.length+' original cards ready to draw.';$('draw').disabled=false;$('pass').disabled=true;}
function switchMode(next){mode=next;$('mode-mission').setAttribute('aria-pressed',String(mode==='mission'));$('mode-choice').setAttribute('aria-pressed',String(mode==='choice'));$('card-stage').classList.toggle('is-choice',mode==='choice');$('instructions').textContent=mode==='mission'?'One person looks at the card privately, tries the mission if they want, then passes the phone. Reveal only what you choose at the end.':'Read the choice aloud. Choose either option, explain if you like, or pass. No votes are saved.';reset();}
function draw(){if(!order.length)return;shown=source()[order.pop()];$('card-title').textContent=shown[0];$('card-detail').textContent=shown[1];$('pass').disabled=false;$('draw').disabled=true;$('game-status').textContent=order.length+' card'+(order.length===1?'':'s')+' left. Pass / hide to give the phone to the next player.';}
function hide(){shown=null;$('card-title').textContent=order.length?'Your next card is waiting.':'Deck finished.';$('card-detail').textContent=order.length?'Pass the phone before drawing again.':'Reset if you want another round.';$('pass').disabled=true;$('draw').disabled=order.length===0;$('game-status').textContent=order.length?'Card hidden. '+order.length+' ready to draw.':'All cards drawn. Reset to play again.';}
$('mode-mission').addEventListener('click',()=>switchMode('mission'));$('mode-choice').addEventListener('click',()=>switchMode('choice'));$('draw').addEventListener('click',draw);$('pass').addEventListener('click',hide);$('reset').addEventListener('click',reset);switchMode('mission');
