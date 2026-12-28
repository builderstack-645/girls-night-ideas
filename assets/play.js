'use strict';
const stories=[
['The tiny train','A tiny train stopped beside a garden.'],
['A library in the rain','The library door opened to a cloud.'],
['A talking toaster','One morning, the kitchen toaster spoke.'],
['A floating cafe','There was a cafe among the clouds.'],
['A postcard from Mars','The postcard reached the wrong planet.'],
['The paper boat','A paper boat sailed down the street.'],
['The enormous umbrella','An umbrella was bigger than a house.'],
['The friendly lighthouse','A lighthouse decided to go on holiday.'],
['A robot painter','A little robot found a blue paintbrush.'],
['A garden of chairs','The garden was growing tiny chairs.'],
['The penguin bus','A penguin drove a bus past the moon.'],
['A musical teacup','The teacup began making gentle sounds.'],
['The upside-down bridge','The bridge pointed toward the sky.'],
['A very small bakery','A mouse opened a miniature bakery.'],
['The sleepy comet','A sleepy comet stopped above a village.'],
['A cloud picnic','A picnic blanket landed on a cloud.'],
['The doorbell','A doorbell rang in an empty field.'],
['A suitcase of flowers','The suitcase held a little garden.'],
['An unusual calendar','The calendar had an extra Tuesday.'],
['A book with wheels','A book rolled down a quiet street.'],
['The chocolate mountain','A mountain smelled faintly of chocolate.'],
['A telescope on a roof','The telescope showed a distant cafe.'],
['A tiny orchestra','Three friendly birds formed an orchestra.'],
['The purple bicycle','A purple bicycle waited beside a fountain.']
];
const choices=[
['Fictional cafe','Would you rather visit a moon cafe or a library under the sea?'],
['Magic weather','Would you rather see one cloud shaped like a whale or a colorful sunset over an imaginary city?'],
['The tiny pet','Would you rather have a toy-sized imaginary elephant or a tiny dragon?'],
['Cozy corner','Would you rather read in a pillow fort or a room with an imaginary view of Saturn?'],
['Fantasy commute','Would you rather travel by floating balloon or a friendly giant turtle?'],
['Silly furniture','Would you rather own a chair shaped like a banana or a lamp shaped like a pear?'],
['A fictional art day','Would you rather paint with rainbow colors or make sculptures from clouds?'],
['Imaginary snack','Would you rather discover a cake shaped like a planet or a biscuit shaped like a little house?'],
['A peculiar room','Would you rather live for one evening in an upside-down room or a room built in a tree?'],
['A curious invention','Would you rather have a pen that draws tiny castles or a notebook that illustrates fictional maps?'],
['A gentle animal parade','Would you rather see friendly penguins on bicycles or pretend otters with tiny hats?'],
['A make-believe vacation','Would you rather explore a glass garden on another planet or a fictional castle made of clouds?']
];
let mode='story',order=[],active=false;
const $=id=>document.getElementById(id),source=()=>mode==='story'?stories:choices;
function shuffled(n){const a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]];}return a;}
function reset(){order=shuffled(source().length);active=false;$('card-title').textContent='Ready for a prompt?';$('card-detail').textContent='Everyone can see the public prompt.';$('game-status').textContent=order.length+' original '+(mode==='story'?'story starters':'choices')+' ready.';$('draw').disabled=false;$('pass').disabled=true;}
function switchMode(next){mode=next;$('mode-story').setAttribute('aria-pressed',String(mode==='story'));$('mode-choice').setAttribute('aria-pressed',String(mode==='choice'));$('card-stage').classList.toggle('is-choice',mode==='choice');$('instructions').textContent=mode==='story'?'Read the starter aloud. Each person adds up to five words to the same story. Finish whenever the group agrees.':'Read the fictional choice aloud and discuss either option together. Anyone can listen or pass; no answers or votes are recorded.';reset();}
function draw(){if(!order.length)return;const current=source()[order.pop()];$('card-title').textContent=current[0];$('card-detail').textContent=current[1];active=true;$('draw').disabled=true;$('pass').disabled=false;$('game-status').textContent=order.length+' prompts left. Finish or skip this round, then choose Next prompt.';}
function next(){if(!active)return;if(order.length){draw();return;}active=false;$('card-title').textContent='Rounds finished.';$('card-detail').textContent='Reset if the group wants to play again.';$('draw').disabled=true;$('pass').disabled=true;$('game-status').textContent='All prompts used. Reset for another round.';}
$('mode-story').addEventListener('click',()=>switchMode('story'));$('mode-choice').addEventListener('click',()=>switchMode('choice'));$('draw').addEventListener('click',draw);$('pass').addEventListener('click',next);$('reset').addEventListener('click',reset);switchMode('story');
