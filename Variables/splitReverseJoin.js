/*Task 1: Decode the Following Reversed Messages 
Use .split(''), reverse.(‘’) and  .join('') to convert messages between strings and 
arrays dynamically. Then log the messages. 
1. Message 1: " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks 
gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam 
gnidoC" 
2. Message 2: "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw 
gnitirw edoc tuB" 
3. Message 3:  "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI 
.lanoisseforp a ekil leef ot evah t'nod uoY" 
4. Message 4: ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom 
tcefrep eht rof tiaw t'noD .yadot trats tsuJ"*/

// Task 1: Decode the Following Reversed Messages

// Message 1
let messageNo1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let decoded1 = messageNo1.split('').reverse().join('');
console.log(decoded1);

// Message 2
let message2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let decoded2 = message2.split('').reverse().join('');
console.log(decoded2);

// Message 3
let messageNo3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let decoded3 = messageNo3.split('').reverse().join('');
console.log(decoded3);

// Message 4
let message4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";
let decoded4 = message4.split('').reverse().join('');
console.log(decoded4);

/*Task 2: Write your own reverse messages 
1. First, write your own short messages of inspiration (without reversing them). 
2. Then, use .split(''), reverse.(‘’) and  .join('') to convert messages between 
strings and arrays dynamically so that you have a reverse output.  
3. Then log the messages. */

// Step 1: Write your own inspirational messages
let shortmsg1 = "You can do it!"
let shortmsg2 = "Believe in yourself!"
let shortmsg3 = "Dream big!"
let shortmsg4 = "Progress, not perfection."

// Step 2: Reverse each message dynamically
let revers1 = shortmsg1.split('').reverse().join('');
let revers2 = shortmsg2.split('').reverse().join('');
let revers3 = shortmsg3.split('').reverse().join('');
let revers4 = shortmsg4.split('').reverse().join('');

// Step 3: Log the reversed messages
console.log(revers1);
console.log(revers2);
console.log(revers3);
console.log(revers4);