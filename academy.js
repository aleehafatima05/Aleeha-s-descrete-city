(() => {
const lessonData=[["logic", "Logic & truth tables", "Foundations", "An output follows from its inputs and a rule.", "A proposition is a statement with a definite truth value. AND is true only when both inputs are true. OR is true when at least one is true. XOR is true when exactly one is true.", "For A=1 and B=1, A AND B=1, A OR B=1, and A XOR B=0. Test 00, 01, 10 and 11 to build the full truth table.", "x AND y = 1 exactly when x = y = 1.", "AI rule systems combine conditions to make decisions. Boolean expressions also define constraints that a solver can test.", "What does XOR output for 1,1?", "0", "1", "It depends on the order.", "Both inputs are 1, so it is false that exactly one input is 1.", "switches"], ["quantifiers", "Predicates & quantifiers", "Foundations", "Make claims about a whole collection or at least one member.", "A predicate P(x) becomes a statement once x is specified. The universal quantifier ∀ means for all. The existential quantifier ∃ means there is at least one.", "For x in {2,4,7}, let P(x) mean x is even. The claim ∃x P(x) is true, witnessed by 2. The claim ∀x P(x) is false, refuted by 7.", "¬∀x P(x) ≡ ∃x ¬P(x)", "Knowledge bases use quantified rules. One witness can satisfy a search query, while a counterexample can disprove a global constraint.", "Which negates 'every case passes'?", "At least one case fails.", "All cases fail.", "At least one passes.", "Negating a universal claim produces an existential counterexample.", "switches"], ["proofs", "Inference & proofs", "Foundations", "Separate an experiment from a mathematical guarantee.", "An inference is valid when true premises cannot lead to a false conclusion. One counterexample refutes a universal statement. Induction proves a base case and a step that carries truth forward.", "To prove 1+3+…+(2n−1)=n², check n=1. If the total is k², adding 2k+1 gives (k+1)².", "p, p → q ⊢ q", "Verifying an algorithm for all inputs requires a proof or equivalent formal argument. Testing examples can still reveal a bug.", "What can refute a universal statement?", "One counterexample", "One confirming case", "An unrelated measurement", "A universal statement claims the property holds for every case.", "switches"], ["sets", "Sets & set operations", "Structures", "Make membership visible.", "A set contains distinct elements. Union includes items in either set, intersection includes items in both, and difference includes items in the first set only.", "If A={apple,orange} and B={orange,pear}, then A∩B={orange} and A∪B={apple,orange,pear}.", "|A∪B|=|A|+|B|−|A∩B|", "Search filters use intersections and unions. A recommender can intersect items a user likes with items available now.", "What is {A,B} ∩ {B,C}?", "{B}", "{A,B,C}", "{A,C}", "Only B occurs in both sets.", "sort"], ["relations", "Relations & partial orders", "Structures", "Connections can be recorded as ordered pairs.", "A relation from A to B is a subset of A×B. A relation on one set may be reflexive, symmetric, antisymmetric, or transitive. A partial order is reflexive, antisymmetric, and transitive.", "If (A,B) and (B,C) are in R, a transitive R must also contain (A,C). The missing pair is a witness when transitivity fails.", "R ⊆ A×B", "Knowledge graphs use relations such as student → knows → skill. Composition follows joined links through a shared middle item.", "If (A,B) and (B,C) are present, what pair does transitivity require?", "(A,C)", "(C,A)", "(B,A)", "Transitivity closes the two-step chain in its original direction.", "links"], ["functions", "Functions & mappings", "Structures", "Every input has exactly one assigned output.", "A function f:A→B maps each input to one output. Injective means distinct inputs have distinct outputs. Surjective means every output in the codomain is reached.", "If two different student IDs map to the same section, the assignment can still be a function. It is not injective.", "∀x∈A, there is exactly one f(x)∈B.", "A trained classifier maps each input to a predicted class. Different inputs can share the same class label.", "Two inputs map to the same output. Is that allowed in a function?", "Yes, if each input has one output.", "No, functions never share outputs.", "Only if both inputs have two outputs.", "Shared outputs violate injectivity, not the definition of a function.", "links"], ["counting", "Counting & combinatorics", "Patterns", "Count outcomes without listing them all.", "Use the product rule for successive choices. Permutations count selections where order matters. Combinations count selections where order does not matter.", "Two fruits and three drinks give 2×3=6 snack pairs. Choosing two classmates for a team of five gives C(5,2)=10.", "C(n,r)=n! ÷ [r!(n−r)!]", "AI search can grow combinatorially. Counting alternatives explains why a solver needs pruning or heuristics.", "How many fruit–drink pairs from 2 fruits and 3 drinks?", "6", "5", "9", "Each of the two fruits pairs with every drink.", "menu"], ["probability", "Discrete probability", "Patterns", "Count favorable outcomes among equally likely outcomes.", "A sample space lists all possible outcomes. For equally likely outcomes, probability is favorable outcomes divided by total outcomes. Independent draws multiply when asking for both events.", "A fair bag with 2 A tokens and 2 B tokens gives P(A)=2/4=1/2. With replacement, P(AA)=1/2×1/2=1/4. Without replacement, P(AA)=2/4×1/3=1/6.", "P(E)=|E|/|Ω| for equally likely outcomes.", "AI uses probability to describe uncertainty. A prediction score can express how much a model favors a class under its assumptions.", "Two A and two B. With replacement, what is P(AA)?", "1/4", "1/2", "1/6", "The bag resets after the first draw, so both factors are 1/2.", "bag"], ["recurrences", "Sequences & recurrences", "Patterns", "Use earlier terms to build later ones.", "A sequence is an ordered list. A recurrence defines later terms using prior terms, with initial conditions to start the process.", "Starting with F₀=0 and F₁=1, Fibonacci gives 0,1,1,2,3,5,8. Each new value adds the previous two.", "Fₙ=Fₙ₋₁+Fₙ₋₂ for n≥2.", "Dynamic programming stores earlier results. Recurrences also describe algorithm work and repeated processes.", "What follows 1, 1, 2, 3, 5 in Fibonacci?", "8", "10", "6", "Add the previous two terms, 3+5.", "sequence"], ["number", "Number theory & modular arithmetic", "Patterns", "Reason about remainders and repeating cycles.", "The greatest common divisor divides both numbers. Modular arithmetic works with residues. The Euclidean algorithm replaces (a,b) with (b,a mod b).", "For 18 and 12, 18 mod 12=6 and 12 mod 6=0, so gcd(18,12)=6. On a 12-hour clock, 10+5≡3 mod 12.", "gcd(a,b)=gcd(b,a mod b)", "Hash tables use modular arithmetic to map keys to buckets. Scheduling uses cycles and periodic indexing.", "What is 17 mod 5?", "2", "3", "5", "17=3×5+2, so 2 is the remainder.", "sequence"], ["graphs", "Graphs & paths", "Networks", "Model places and the connections between them.", "A graph has vertices and edges. A path follows edges. In an unweighted graph, breadth-first search finds a path using the fewest edges.", "If A connects to B and C, and both connect to D, either route takes two edges. Closing B–D leaves A→C→D available.", "G=(V,E)", "Road networks and knowledge graphs store connections. Graph search helps an AI agent plan a sequence of actions.", "Which object represents a station in a railway graph?", "A vertex", "An edge", "A probability", "Stations are the objects. Tracks connect them as edges.", "route"], ["trees", "Trees & traversals", "Networks", "Organize choices as branches without cycles.", "A tree is connected and has no cycles. A rooted tree has a designated root. Preorder visits root before its children; breadth-first traversal visits by level.", "For A with children B,C and B with child D, left-to-right preorder is A,B,D,C. Level order is A,B,C,D.", "A finite tree with n vertices has n−1 edges.", "Decision trees route an input through tests. Search trees record possible future moves in games or planning.", "How many edges are in a tree with 7 vertices?", "6", "7", "8", "A tree with n vertices has n−1 edges.", "tree"], ["coloring", "Graph coloring & scheduling", "Networks", "Give connected items different labels.", "A proper vertex coloring assigns different colors to adjacent vertices. In a clash graph, courses are vertices and a conflict is an edge.", "Three courses meeting pairwise in conflict form a triangle. They require three colors, so they need three distinct exam slots.", "For every edge {u,v}, color(u) ≠ color(v).", "Constraint solvers assign limited time slots, channels, or resources while respecting conflicts.", "How many colors does a triangle need?", "3", "2", "1", "Every vertex touches both others, so all three colors must differ.", "route"], ["algorithms", "Algorithms, growth & searching", "Algorithms", "Measure how the work changes with input size.", "An algorithm is a finite procedure. Linear search checks candidates one at a time. Binary search halves a sorted interval. Big-O describes an asymptotic upper bound.", "On sorted values 2,4,6,8,10, target 8 is found by first comparing with 6, then searching the upper portion.", "Binary search: O(log n) comparisons on sorted data.", "Search speed matters when an AI system retrieves information or selects among many states.", "What prerequisite does standard binary search need?", "Sorted data", "All values equal", "A graph with cycles", "Each comparison excludes a half only because values are sorted.", "search"], ["sorting", "Sorting & invariants", "Algorithms", "Track what stays true while a procedure runs.", "Insertion sort grows a sorted prefix. Bubble sort swaps adjacent out-of-order values. An invariant is a property that remains true at designated points of the algorithm.", "For 4,2,3, insertion sort first makes prefix 2,4, then inserts 3 between 2 and 4.", "Insertion sort has O(n²) worst-case comparisons.", "Sorting helps rank results, prioritize tasks and prepare searchable data.", "What grows after each insertion sort pass?", "A sorted prefix", "An unsorted prefix", "The number of input elements", "The next item is inserted into its correct place within the prefix.", "search"], ["ai", "Discrete structures in AI", "Algorithms", "Connect logical rules, graphs and probability to decisions.", "An AI search problem has states, actions, a start, and a goal. BFS optimizes edge count for equal costs. Dijkstra optimizes nonnegative total costs. A* adds a heuristic estimate.", "If A→D is 8 credits and A→B→D costs 2+3=5, the route with fewer edges is more expensive. Pick the algorithm that fits the objective.", "A* priority f(n)=g(n)+h(n).", "AI uses sets for state collections, logic for constraints, relations for knowledge, graphs for search, and probability for uncertainty.", "What does h(n) estimate in A*?", "Remaining cost to the goal", "Cost already paid", "Number of selected classes", "g(n) tracks cost so far, while h(n) estimates the remainder.", "route"]];
const lessonById=Object.fromEntries(lessonData.map(row=>[row[0],row]));
const $=id=>document.getElementById(id);
const view=$('academy-view');
const el=(tag,text='',cls='')=>{const n=document.createElement(tag);n.textContent=text;if(cls)n.className=cls;return n;};
function add(parent,tag,text,cls){const n=el(tag,text,cls);parent.append(n);return n;}
function button(text,fn,cls='ac-button'){const b=el('button',text,cls);b.type='button';b.onclick=fn;return b;}
function link(text,path,cls='ac-button'){const a=el('a',text,cls);a.href='#'+path;return a;}
function block(parent,tag='section',cls='ac-card'){return add(parent,tag,'',cls);}
let progress={};
try{progress=JSON.parse(localStorage.getItem('ge105.city.academy.v1')||'{}')||{};}catch{}
function done(id){progress[id]=true;try{localStorage.setItem('ge105.city.academy.v1',JSON.stringify(progress));}catch{}}
function heading(label,title,copy){
 const h=block(view,'header','ac-heading');add(h,'p',label,'ac-label');add(h,'h2',title);add(h,'p',copy);
}
function card(parent,title,copy,url,label){
 const c=block(parent,'article');add(c,'h3',title);add(c,'p',copy);
 c.append(link(label,url));return c;
}
function feedback(parent,initial=''){
 const status=add(parent,'p',initial,'ac-feedback');status.setAttribute('role','status');return status;
}
function instructions(parent,steps){
 const list=add(parent,'ol','','ac-steps');
 for(const s of steps)add(list,'li',s);
}
function choices(parent,values,callback){
 const group=block(parent,'div','ac-options');
 values.forEach(v=>group.append(button(v,()=>callback(v,group))));
 return group;
}
function choiceExercise(parent,options,correct,explanation,onSuccess=()=>{}){
 const status=feedback(parent,'Choose an answer to check your reasoning.');
 const group=choices(parent,options,(selection,row)=>{
  const ok=selection===correct;
  status.textContent=(ok?'Correct. ':'Try again. ')+explanation;
  row.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===selection)));
  if(ok)onSuccess();
 });
 parent.insertBefore(group,status);
}
function academyHome(){
 heading('DISCRETE CITY / LEARNING STUDIO','A city you can learn in','Open a lesson, play a quick round, or ask how a concept connects to AI.');
 const grid=block(view,'div','ac-grid');
 card(grid,'Course atlas','16 topic pages with definitions, worked examples, AI connections and knowledge checks.','course','Explore the syllabus');
 card(grid,'Practice arcade','Hands-on puzzles for counting, probability, sets, relations and graphs.','games','Choose a game');
 card(grid,'Quiz room','One check for each topic with explanations and a score.','quiz','Start a quiz');
 card(grid,'City Guide','Ask a syllabus question in plain English or Roman Urdu.','tutor','Open the tutor');
 card(grid,'Interactive city labs','Experiment with switches, set membership, relation links, draws and rail routing.','districts','Go to city labs');
 const score=lessonData.filter(r=>progress['lesson:'+r[0]]).length;
 add(view,'p',score+' of '+lessonData.length+' lesson checks completed','ac-progress');
}
function course(){
 heading('DISCRETE CITY / COURSE','Course atlas','Follow the modules in order, or open a topic directly. Every lesson includes a concrete example and an AI connection.');
 for(const name of [...new Set(lessonData.map(r=>r[2]))]){
  add(view,'h3',name,'ac-group');
  const grid=block(view,'div','ac-grid');
  for(const r of lessonData.filter(row=>row[2]===name)){
   card(grid,r[1],r[3],'lesson/'+r[0],progress['lesson:'+r[0]]?'Review lesson':'Open lesson');
  }
 }
}
function lesson(id){
 const r=lessonById[id];if(!r){course();return;}
 const [,name,group,lead,definition,example,formula,ai,q,answer,b,c,explain,game]=r;
 view.append(link('← Course atlas','course','ac-back'));
 heading(group,name,lead);
 const grid=block(view,'div','ac-detail');
 const core=block(grid);
 for(const [label,content] of [['Definition',definition],['Notation',formula],['Worked example',example],['Connection to AI',ai]]){
  add(core,'h3',label);add(core,'p',content,label==='Notation'?'ac-formula':'');
 }
 const practice=block(grid);add(practice,'h3','Check your understanding');add(practice,'p',q);
 choiceExercise(practice,ordered([answer,b,c],lessonData.indexOf(r)),answer,explain,()=>done('lesson:'+id));
 practice.append(link('Play a related game','game/'+game));
 const next=lessonData[lessonData.indexOf(r)+1];if(next)practice.append(link('Next lesson →','lesson/'+next[0]));
}
function ordered(values,n){return values.map((_,i)=>values[(i+n)%values.length]);}
const gameInfo={
 menu:['Market Match','Counting','Pair every fruit with every drink.'],
 arrangements:['Build the Badge','Counting','See how order changes the number of outcomes.'],
 bag:['What’s in the Bag?','Probability','Predict your chance of drawing A from a 2A, 2B bag.'],
 pairs:['Two Draws','Probability','Compare AA with replacement and without replacement.'],
 sort:['Sort the Market','Sets','Place each token in its correct Venn region.'],
 links:['Connect the Links','Relations','Use a shared skill to discover a project match.'],
 route:['Find the Detour','Graphs','Build a railway route after a connection closes.'],
 tree:['Visit the Tree','Trees','Visit a family tree in the right order.'],
 switches:['Light the Lamp','Logic','Choose two inputs to make a gate do what you want.'],
 sequence:['Next in Line','Patterns','Find the next number by testing the rule.'],
 search:['Half the Search','Algorithms','Find a target by cutting a sorted list in half.']
};
function games(){
 heading('DISCRETE CITY / PRACTICE','Practice arcade','Pick a game. Read the steps, try a move, and see why it works.');
 const entries=Object.entries(gameInfo);
 const tools=block(view,'div','ac-arcade-tools');
 const label=add(tools,'label','Topic');label.htmlFor='arcade-topic';
 const topic=add(tools,'select','');topic.id='arcade-topic';
 for(const value of ['All topics',...new Set(entries.map(([,info])=>info[1]))])add(topic,'option',value);
 const count=add(tools,'span','');count.setAttribute('role','status');
 const grid=block(view,'div','ac-grid');
 function update(){
  const visible=entries.filter(([,info])=>topic.selectedIndex===0||info[1]===topic.value);
  count.textContent=entries.filter(([id])=>progress['game:'+id]).length+' of '+entries.length+' games completed';
  grid.replaceChildren();
  for(const [id,[name,theme,description]] of visible){
   const finished=Boolean(progress['game:'+id]);
   const tile=card(grid,name,theme+' · '+description,'game/'+id,finished?'Replay':'Play');
   if(finished)add(tile,'p','Completed','ac-label');
  }
 }
 topic.onchange=update;update();
}
function game(id){
 const info=gameInfo[id];if(!info){games();return;}
 view.append(link('← Practice arcade','games','ac-back'));
 heading(info[1],info[0],info[2]);
 const board=block(view,'section','ac-card ac-game');
 const tools=block(board,'div','ac-game-tools');
 const state=add(tools,'p',progress['game:'+id]?'Completed':'In progress','ac-label');
 tools.append(button('Restart round',()=>{
  view.replaceChildren();
  game(id);
  view.querySelector('.ac-game-tools button').focus({preventScroll:true});
 }));
 const win=(status,message)=>{
  done('game:'+id);state.textContent='Completed';
  status.dataset.result='complete';status.textContent=message;
 };
 switch(id){
  case 'menu':{
   instructions(board,['Select a fruit.','Select a drink.','Make each different pairing once.']);
   const found=new Set(),a=['Apple','Orange'],b=['Water','Juice','Tea'];let fruit='';
   const fruitRow=choices(board,a,(v,row)=>{fruit=v;row.querySelectorAll('button').forEach(n=>n.setAttribute('aria-pressed',String(n.textContent===v)));status.textContent='Now choose a drink with '+v+'.';});
   fruitRow.setAttribute('aria-label','Fruits');
   const drinkRow=choices(board,b,v=>{
    if(!fruit){status.textContent='Choose a fruit first.';return;}
    const key=fruit+' + '+v;const size=found.size;found.add(key);
    pairs.replaceChildren(...[...found].map(x=>el('li',x)));
    if(found.size===6)win(status,'All six pairs found. 2 fruits × 3 drinks = 6.');
    else status.textContent=found.size+' / 6 unique pairs.'+(size===found.size?' That pair already exists.':'');
   });
   drinkRow.setAttribute('aria-label','Drinks');
   const status=feedback(board,'Choose a fruit to start.'),pairs=add(board,'ul','','ac-outcomes');
   break;
  }
  case 'arrangements':{
   instructions(board,['Pick two letters to make a badge.','Choose whether order matters.','Build every unique badge for that rule.']);
   let orderedMode=true,first=null;const found=new Set();
   const count=feedback(board,'Pick the first letter.'),badges=add(board,'ul','','ac-outcomes');
   const mode=choices(board,['Order matters','Order does not matter'],(name)=>{
    orderedMode=name==='Order matters';first=null;found.clear();badges.replaceChildren();count.textContent='New round. Pick the first letter.';
   });
   board.insertBefore(mode,count);
   const picker=choices(board,['A','B','C'],v=>{
    if(first===null){first=v;count.textContent='First letter '+v+'. Pick a different second letter.';return;}
    if(v===first){count.textContent='Use two different letters.';return;}
    const pair=[first,v];if(!orderedMode)pair.sort();
    first=null;const result=pair.join('');const repeated=found.has(result);found.add(result);
    badges.replaceChildren(...[...found].sort().map(x=>el('li',x)));
    const target=orderedMode?6:3;
    if(found.size===target)win(count,orderedMode?'All 6 badges found. AB and BA count separately.':'All 3 badges found. AB and BA represent the same pair.');
    else count.textContent=found.size+' of '+target+' unique badges. '+(repeated?'That badge already exists. ':'')+'Pick a first letter.';
   });
   board.insertBefore(picker,count);
   break;
  }
  case 'bag':{
   instructions(board,['Count the A tokens and all tokens.','Predict the chance of drawing A.','Simulate draws. Each token goes back into the bag.']);
   const chips=block(board,'div','ac-options');
   ['A','A','B','B'].forEach(x=>add(chips,'span',x,'ac-chip'));
   let solved=false,draws=0,hits=0;
   choiceExercise(board,['2/4','1/4','3/4'],'2/4','Two of the four tokens are A.',()=>{solved=true;done('game:bag');});
   const result=feedback(board,'Try a draw to compare prediction and observation.');
   const draw=n=>{let last='';for(let i=0;i<n;i++){last=Math.random()<.5?'A':'B';hits+=Number(last==='A');draws++;}result.textContent=(n===1?'Drew '+last+'. ':'Ran 20 draws. ')+'Observed A: '+hits+'/'+draws+'.'+(solved?' Predicted: 2/4.':'');};
   board.append(button('Draw one',()=>draw(1)),button('Draw 20',()=>draw(20)));break;
  }
  case 'pairs':{
   instructions(board,['Start with two A and two B tokens.','Choose whether the first token returns to the bag.','Predict the chance of AA.']);
   let replace=true;const panel=block(board,'div','ac-nested');
   function build(){
    panel.replaceChildren();
    add(panel,'p',replace?'First A: 2/4. Put it back. Second A: 2/4.':'First A: 2/4. Keep it out. Second A: 1/3.','ac-formula');
    const choicesList=['1/4','1/6','1/2'];
    choiceExercise(panel,choicesList,replace?'1/4':'1/6',replace?'2/4 × 2/4 = 1/4. The bag resets.':'2/4 × 1/3 = 1/6. Only one A remains.',()=>done('game:pairs'));
   }
   board.insertBefore(choices(board,['With replacement','Without replacement'],v=>{replace=v==='With replacement';build();}),panel);
   build();break;
  }
  case 'sort':{
   instructions(board,['Read the object’s color and shape.','Choose its region. The overlap needs both properties.']);
   const rounds=[['Copper circle','Both sets'],['Copper square','Copper only'],['Ivory circle','Round only'],['Ivory square','Neither']];
   let i=0;const item=add(board,'p',rounds[0][0],'ac-formula'),status=feedback(board,'A is Copper. B is Round.');
   choices(board,['Copper only','Both sets','Round only','Neither'],v=>{
    if(i>=rounds.length)return;
    if(v!==rounds[i][1]){status.textContent='Check the color and shape again.';return;}
    i++;
    if(i===rounds.length){win(status,'All four regions sorted correctly.');item.textContent='Complete';}
    else{status.textContent='Correct. Now sort the next object.';item.textContent=rounds[i][0];}
   });break;
  }
  case 'links':{
   instructions(board,['Read the two links.','Follow both arrows through their shared middle item.','Choose the resulting pair.']);
   add(board,'p','Aleeha → Python   /   Python → Forecasting','ac-formula');
   choiceExercise(board,['Aleeha → Forecasting','Forecasting → Aleeha','Python → Aleeha'],'Aleeha → Forecasting','Both arrows meet at Python, so the composition links Aleeha to Forecasting.',()=>done('game:links'));
   break;
  }
  case 'route':{
   instructions(board,['Start at A.','B–D is closed. Choose a connected next station.','Reach D in two moves.']);
   const path=['A'],net={A:['B','C'],B:['A'],C:['A','D'],D:['C']};
   add(board,'p','Open tracks: A–B, A–C, C–D. Closed: B–D.','ac-formula');
   const visual=add(board,'p','A','ac-path');const status=feedback(board,'Choose your next station.');
   choices(board,['A','B','C','D'],v=>{
    if(path.at(-1)==='D')return;
    if(!net[path.at(-1)].includes(v)){status.textContent='No open track connects those stations.';return;}
    path.push(v);visual.textContent=path.join(' → ');
    if(v==='D'&&path.length===3)win(status,'Shortest detour found. Two edges connect A and D.');
    else if(v==='D')status.textContent='You reached D. Reset and aim for two moves.';
    else status.textContent='You are at '+v+'. Choose the next open track.';
   });
   board.append(button('Reset route',()=>{path.splice(1);visual.textContent='A';status.textContent='Choose your next station.';}));break;
  }
  case 'tree':{
   instructions(board,['Start at A, the root.','Visit each level from left to right before moving down.']);
   const tree=block(board,'div','ac-tree');tree.setAttribute('aria-label','A has children B and C. B has child D.');
   for(const level of [['A'],['B','C'],['D']]){
    const line=block(tree,'div','ac-tree-level');for(const node of level)add(line,'span',node,'ac-chip');
   }
   const order=['A','B','C','D'];const route=[];const status=feedback(board,'Start with the root.');
   choices(board,order,v=>{
    if(route.length===4)return;
    if(v!==order[route.length]){status.textContent='Look at the current level first.';return;}
    route.push(v);
    if(route.length===4)win(status,'Level order: '+route.join(' → ')+'.');
    else status.textContent=route.join(' → ')+' · Choose the next node.';
   });break;
  }
  case 'switches':{
   instructions(board,['AND needs both switches on.','Tap A or B to flip that switch.','Get the lamp to turn on.']);
   let bits=[0,0];const status=feedback(board,'Lamp OFF. Both switches start at 0.');
   const panel=block(board,'div','ac-options');
   function draw(){
    panel.replaceChildren(...bits.map((x,i)=>button((i?'B':'A')+' = '+x,()=>{bits[i]^=1;draw();})));
    if(bits[0]&&bits[1])win(status,'Lamp ON. 1 AND 1 = 1.');
    else status.textContent='Lamp OFF. AND needs both inputs at 1.';
   }
   draw();break;
  }
  case 'sequence':{
   instructions(board,['Read the sequence.','Compare the gap between terms.','Pick the next value.']);
   add(board,'p','3 → 6 → 9 → 12 → ?','ac-formula');
   choiceExercise(board,['14','15','24'],'15','Each step adds 3, so 12+3=15.',()=>done('game:sequence'));break;
  }
  case 'search':{
   instructions(board,['Find 14 in the sorted list.','Test the middle first.','Keep the half where 14 can still occur.']);
   add(board,'p','2, 4, 6, 8, 10, 12, 14, 16','ac-formula');
   choiceExercise(board,['Keep the right half','Keep the left half','Stop at 8'],'Keep the right half','14 is greater than 8, and the list is sorted.',()=>done('game:search'));break;
  }
 }
 board.append(button('Play again',render),link('Choose another game','games','ac-back'));
}
function quiz(){
 heading('DISCRETE CITY / QUIZ','Quiz room','Sixteen questions cover the course atlas. Choose an answer, check the explanation, then go to the next question.');
 const panel=block(view);let i=0,score=0;
 function render(){
  panel.replaceChildren();
  if(i===lessonData.length){add(panel,'h3','Score: '+score+' / '+lessonData.length);panel.append(button('Try again',()=>{i=0;score=0;render();}));return;}
  const r=lessonData[i];add(panel,'p','Question '+(i+1)+' of '+lessonData.length,'ac-label');add(panel,'h3',r[8]);
  const status=feedback(panel);
  const next=button('Next question',()=>{i++;render();});next.disabled=true;
  const pick=choices(panel,ordered([r[9],r[10],r[11]],i), (v,list)=>{
   if(!next.disabled)return;
   const yes=v===r[9];score+=Number(yes);
   status.textContent=(yes?'Correct. ':'Correct answer: '+r[9]+'. ')+r[12];
   list.querySelectorAll('button').forEach(b=>b.disabled=true);next.disabled=false;
  });panel.insertBefore(pick,status);panel.append(next);
 }
 render();
}
const tutorBank=[["logic", "AND aur OR mein kya farq hai?", "and or difference farq comparison", "AND is 1 only when both inputs are 1. OR is 1 when at least one is 1. For (1,0), AND=0 and OR=1."], ["logic", "What is XOR?", "xor exclusive or gate", "XOR is 1 when exactly one input is 1. In the input order 00, 01, 10, 11 its outputs are 0, 1, 1, 0."], ["logic", "What is a proposition?", "proposition statement truth value", "A proposition is a statement with a definite truth value. “7 is prime” is a proposition. “Close the door” is a command and has no truth value."], ["logic", "How do I make a truth table?", "truth table banaye rows truth table", "List all input assignments, then evaluate the expression row by row. With two variables the rows are 00, 01, 10, 11. With n variables there are 2ⁿ rows."], ["logic", "When is implication false?", "implication conditional false antecedent", "p→q is false only when p is true and q is false. If p is false, the conditional is true regardless of q in classical propositional logic."], ["logic", "What are converse and contrapositive?", "converse contrapositive inverse", "For p→q, the converse is q→p, the inverse is ¬p→¬q, and the contrapositive is ¬q→¬p. The contrapositive is equivalent to the original."], ["logic", "What are De Morgan’s laws?", "de morgan demorgan negation", "¬(p∧q) means ¬p∨¬q. Similarly, ¬(p∨q) means ¬p∧¬q. The negation moves inward and switches AND with OR."], ["logic", "What are tautology and contradiction?", "tautology contradiction contingency", "A tautology is true in every truth-table row, such as p∨¬p. A contradiction is false in every row, such as p∧¬p. A contingency has both true and false rows."], ["quantifiers", "Predicate aur proposition mein kya farq hai?", "predicate proposition variable difference", "“x is even” is a predicate with a free variable. After substituting x=4, or binding x with a quantifier over a specified domain, it becomes a proposition."], ["quantifiers", "How do I negate a universal claim?", "negate universal every all quantifier", "Negate ∀x P(x) as ∃x ¬P(x). “Every student passed” becomes “At least one student did not pass.”"], ["quantifiers", "How do I negate an existential claim?", "existential negate some exists quantifier", "Negate ∃x P(x) as ∀x ¬P(x). “At least one route is open” becomes “Every route is closed.”"], ["quantifiers", "Does quantifier order matter?", "quantifier order nested exists all", "Yes. ∀x∃y can allow a different y for each x. ∃y∀x requires one common y for all x."], ["proofs", "What is a counterexample?", "counterexample proof disprove witness", "One case that satisfies the assumptions but violates the claim disproves a universal statement. For “Every prime is odd,” the number 2 is a counterexample."], ["proofs", "How does mathematical induction work?", "induction base inductive step", "Prove the base case. Then assume the statement at an arbitrary k and prove it for k+1. For sums of odd numbers, add 2k+1 to k² to obtain (k+1)²."], ["proofs", "What are direct proof and proof by contradiction?", "direct proof contradiction assume", "A direct proof starts with the assumptions and derives the claim. In proof by contradiction, assume the claim is false under the assumptions and derive an impossibility."], ["proofs", "What is modus ponens?", "modus ponens inference valid argument", "From p and p→q, infer q. If your card is valid and a valid card opens the door, the door opens."], ["proofs", "Is affirming the consequent valid?", "affirming consequent fallacy invalid inference", "From p→q and q, you cannot infer p. A wet street may come from a sprinkler even if rain always makes the street wet."], ["sets", "Union aur intersection ka farq kya hai?", "union intersection farq difference venn", "Union contains items in either set. Intersection contains items in both. For {A,B} and {B,C}, union is {A,B,C} and intersection is {B}."], ["sets", "What is a subset?", "subset proper subset inclusion", "A⊆B means every member of A is also in B. A proper subset additionally requires A≠B. The empty set is a subset of every set."], ["sets", "What is a power set?", "power set subsets cardinality", "The power set contains every subset, including the empty set and the original set. An n-element set has 2ⁿ subsets because each element independently has an include/exclude choice."], ["sets", "What are difference and complement?", "set difference complement universal set", "A∖B keeps members in A that are outside B. The complement of A keeps members of the chosen universe U that are outside A."], ["sets", "What is the Cartesian product?", "cartesian product ordered pair times", "A×B contains all pairs (a,b) where a comes from A and b from B. For finite sets, |A×B|=|A|×|B|."], ["sets", "What is inclusion–exclusion for two sets?", "inclusion exclusion size union overlap", "Add both set sizes, then subtract the intersection once: |A∪B|=|A|+|B|−|A∩B|. If the counts are 8, 7, and 3, the union has 12 members."], ["relations", "What is a relation?", "relation ordered pairs subset cartesian", "A relation from A to B is a collection of ordered pairs in A×B. One person may be related to several projects, and another person may have no link."], ["relations", "How do I test reflexive, symmetric and transitive?", "reflexive symmetric transitive antisymmetric properties", "Reflexive: every (a,a) is present. Symmetric: (a,b) forces (b,a). Antisymmetric: having both directions forces a=b. Transitive: (a,b) and (b,c) force (a,c)."], ["relations", "What is an equivalence relation?", "equivalence relation equivalence class partition", "An equivalence relation is reflexive, symmetric, and transitive. Equal remainders modulo 3 partition integers into three disjoint equivalence classes."], ["relations", "What is a partial order?", "partial order poset hasse antisymmetry", "A partial order is reflexive, antisymmetric and transitive. Subset inclusion is a partial order. Two sets can be incomparable if neither contains the other."], ["relations", "What is relation composition?", "relation composition compose skill project", "If a is related to b by R and b is related to c by S, then (a,c) belongs to S∘R. The same middle element must connect the two steps."], ["functions", "What makes a relation a function?", "function relation exactly one mapping", "Each input in the domain must have exactly one output in the codomain. Two different inputs may share an output. One input cannot have two outputs."], ["functions", "What are domain, codomain and range?", "domain codomain range image function", "The domain is the set of inputs. The codomain is the declared set of possible outputs. The range is the set of outputs actually produced."], ["functions", "What are injective, surjective and bijective?", "injection surjection bijection one to one onto", "Injective means no two inputs share an output. Surjective means every codomain element is used. Bijective means both hold."], ["functions", "When does a function have an inverse?", "inverse function bijection inverse mapping", "A function has an inverse from its codomain back to its domain exactly when it is bijective. Each output must identify one and only one input."], ["counting", "When do I add and when do I multiply?", "addition product counting sum multiply", "Add counts for disjoint alternatives. Multiply counts for successive choices when each first choice has the same number of second choices. Two fruits paired with three drinks gives six pairs."], ["counting", "Permutation aur combination ka farq kya hai?", "permutation combination order farq counting", "Permutation counts ordered arrangements. Combination counts unordered selections. Choosing two class representatives is a combination if their jobs are identical."], ["counting", "What does factorial mean?", "factorial 0! arrangements", "n! multiplies all positive integers from 1 to n. For n=4 it is 24. 0!=1 because there is one empty arrangement."], ["counting", "What is the pigeonhole principle?", "pigeonhole boxes drawers", "If more objects than boxes are assigned to boxes, some box has at least two objects. Among 13 people, at least two share a birth month."], ["counting", "How do I count binary strings?", "binary strings count bits", "For length n without restrictions, there are 2ⁿ strings. If exactly k bits must be 1, choose their positions in C(n,k) ways."], ["probability", "What is a sample space?", "sample space outcome event total chance", "The sample space lists all possible elementary outcomes. An event is a subset. A fair die has sample space {1,2,3,4,5,6}; the even event has three outcomes."], ["probability", "What does replacement change?", "with without replacement bag repeat", "With replacement the composition resets before the next draw. Without replacement the second draw uses a smaller bag with the first token removed."], ["probability", "What is conditional probability?", "conditional probability given bayes", "P(A|B)=P(A∩B)/P(B) when P(B)>0. It restricts attention to B. If 4 of 10 B cases are also A, then P(A|B)=4/10."], ["probability", "What does independence mean?", "independent independence dependent probability", "A and B are independent if P(A∩B)=P(A)P(B). For two fair coin flips, the first result does not change the probability of the second."], ["probability", "Are disjoint events independent?", "mutually exclusive disjoint independent", "Two disjoint events with positive probabilities cannot be independent. Their intersection is empty, but their probability product is positive."], ["probability", "What is a complement event?", "at least one complement none probability", "The complement contains outcomes outside the event. P(at least one)=1−P(none). For two fair flips, P(at least one head)=1−1/4=3/4."], ["probability", "What is Bayes’ rule?", "bayes posterior prior probability", "P(A|B)=P(B|A)P(A)/P(B), when P(B)>0. It updates the probability of A after observing B."], ["recurrences", "What is a recurrence?", "recurrence recursive initial sequence", "A recurrence expresses later terms using earlier terms. Initial values make it possible to start. a₀=2 and aₙ=3aₙ₋₁ produces 2,6,18,54."], ["recurrences", "What are arithmetic and geometric sequences?", "arithmetic geometric difference ratio sequence", "An arithmetic sequence adds a fixed difference, such as 2,5,8,11. A geometric sequence multiplies by a fixed ratio, such as 2,6,18,54."], ["recurrences", "How do I compute Fibonacci numbers?", "fibonacci fib sequence dynamic programming", "Begin with F₀=0 and F₁=1, then add the previous two values: 0,1,1,2,3,5,8. Keeping earlier results avoids computing them repeatedly."], ["number", "What is modulo?", "modulo remainder clock residue", "a mod m is the remainder in 0 through m−1 for positive m. On a 12-hour clock, 10+5 gives 3 because 15 mod 12=3."], ["number", "How does Euclid’s GCD algorithm work?", "euclid gcd greatest common divisor", "Replace (a,b) with (b,a mod b) until b=0. For 48 and 18 the remainders are 12, 6, and 0, so the GCD is 6."], ["number", "What is a prime number?", "prime composite divisor", "A prime is an integer greater than 1 whose only positive divisors are 1 and itself. 2 is prime; 1 is neither prime nor composite."], ["graphs", "Vertices aur edges kya hote hain?", "vertex vertices node edge connection graph", "Vertices represent objects. Edges represent their connections. Stations are vertices in a transit graph and tracks are edges."], ["graphs", "What are a walk, path and cycle?", "walk path cycle graph repeat", "A walk follows adjacent vertices and may repeat vertices or edges. A simple path repeats no vertex. A cycle returns to its start without repeating other vertices."], ["graphs", "Directed aur undirected graph ka farq?", "directed undirected arrows digraph", "A directed edge has an orientation, such as a one-way road. An undirected edge represents a two-way connection."], ["graphs", "How do I tell whether a graph is connected?", "connected component reachability graph", "In an undirected graph, start BFS or DFS from one vertex. The graph is connected if every vertex is reached. Each separate reachable group is a component."], ["graphs", "How do BFS and DFS differ?", "bfs dfs breadth depth traversal", "BFS uses a queue and explores by distance in edges. DFS follows a branch using recursion or a stack, then backtracks. BFS finds fewest-edge paths in unweighted graphs."], ["graphs", "What is the handshaking lemma?", "handshaking degree sum edges", "In an undirected graph the vertex degrees sum to 2|E| because every edge contributes one endpoint to each side. The number of odd-degree vertices is even."], ["graphs", "What is an adjacency matrix?", "adjacency matrix represent graph", "Entry M[i,j] records whether vertex i is adjacent to j. For a simple undirected graph the matrix is symmetric with zeros on the diagonal."], ["graphs", "Euler aur Hamilton ka kya farq hai?", "euler hamilton vertices edges trail cycle", "An Euler trail uses each edge exactly once. A Hamiltonian path visits each vertex exactly once. A cycle returns to its starting vertex."], ["trees", "What makes a graph a tree?", "tree connected acyclic edges vertices", "A finite undirected tree is connected and has no cycles. It has n−1 edges for n vertices, and exactly one simple path between any two vertices."], ["trees", "What are root, parent and leaf?", "root parent leaf binary tree", "The root is the designated start of a rooted tree. A parent has a child below it. A leaf has no children."], ["trees", "How do tree traversals differ?", "preorder inorder postorder level order traversal", "Preorder visits root, then left, then right. Inorder visits left, root, right. Postorder visits left, right, root. Level order visits by depth, usually left to right."], ["trees", "What is a spanning tree?", "spanning tree minimum mst weighted graph", "A spanning tree connects every vertex of a connected graph using a subset of its edges and no cycles. A minimum spanning tree also minimizes total edge weight."], ["coloring", "How does coloring schedule exams?", "coloring exam schedule graph conflict", "Make each course a vertex. Add an edge between courses with common students. Colors are exam slots. A valid coloring prevents adjacent courses from sharing a slot."], ["coloring", "Why does a triangle need three colors?", "triangle three colors chromatic graph", "Every vertex in a triangle touches both other vertices, so the three vertices need three different colors."], ["algorithms", "What is Big-O?", "big o complexity asymptotic growth", "Big-O describes an asymptotic upper bound on growth. Linear search uses O(n) comparisons in the worst case. Binary search on sorted input uses O(log n)."], ["algorithms", "Why must binary search use sorted data?", "binary search sorted half linear search", "When the middle value is smaller than the target, sorted order guarantees everything to its left can be excluded. Without sorted order that guarantee fails."], ["algorithms", "When should I use Dijkstra instead of BFS?", "dijkstra bfs weighted cheapest shortest", "Use BFS for fewest edges in an unweighted graph or a graph with uniform costs. Use Dijkstra to minimize total cost when edge weights are nonnegative."], ["sorting", "How do insertion sort and bubble sort differ?", "insertion bubble sorting compare", "Insertion sort grows a sorted prefix by placing the next item into position. Bubble sort compares adjacent items and moves an extreme toward the end of the unsorted region."], ["sorting", "What is a stable sort?", "stable sorting equal keys order", "A stable sort preserves the original relative order of items whose keys are equal. This matters when sorting by one field after a previous sort by another field."], ["ai", "What is a heuristic in A*?", "astar a* heuristic estimate search ai", "A* prioritizes a state using f=g+h. g is the path cost already paid and h estimates the remaining cost. A suitable heuristic helps focus the search."], ["ai", "How do knowledge graphs use relations?", "knowledge graph ai triples relations", "A knowledge graph stores links such as (Student, knows, Python). A query can combine linked facts to find projects that use the student's skill."], ["ai", "How do decision trees make predictions?", "decision tree classifier machine learning ai", "Each internal node asks a feature question, branches represent answers, and a leaf holds a predicted class or value. An input follows one root-to-leaf path."], ["ai", "Why is discrete maths important in AI?", "ai discrete connection artificial intelligence", "Logic represents constraints, sets organize possible states, graphs represent choices and links, trees organize decisions, and probability handles uncertainty."]];
const numerals={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,do:2,teen:3,chaar:4,paanch:5};
function normalizeTutor(value){
 return value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');
}
function ratio(n,d){
 let a=n,b=d;
 while(b){[a,b]=[b,a%b];}
 return d===0?'undefined':(d/a===1?String(n/a):(n/a)+'/'+(d/a));
}
function calculateTutor(question){
 let q=question.toLowerCase().replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|do|teen|chaar|paanch)\b/g,(word)=>numerals[word]);
 const tokens=Object.fromEntries([...q.matchAll(/\b(\d+)\s*([ab])\b/g)].map(m=>[m[2],Number(m[1])]));
 if(Object.hasOwn(tokens,'a')&&Object.hasOwn(tokens,'b')&&tokens.a+tokens.b>0&&tokens.a+tokens.b<=10000){
  const total=tokens.a+tokens.b;
  const event=q.match(/\b(?:p\s*\(\s*)?(aa|ab|ba|bb)\b/)?.[1]||'aa';
  const [x,y]=event,a=tokens[x],b=tokens[y];
  const w=ratio(a*b,total*total);
  const numerator=a*Math.max(0,b-Number(x===y));
  const without=total<2?'two draws impossible':ratio(numerator,total*(total-1));
  return 'Bag: '+tokens.a+' A and '+tokens.b+' B ('+total+' total). Each physical token is equally likely on a uniform draw.\n\nP(A) = '+tokens.a+'/'+total+' = '+ratio(tokens.a,total)+'. P(B) = '+tokens.b+'/'+total+' = '+ratio(tokens.b,total)+'.\n\nFor the ordered result '+event.toUpperCase()+':\nWith replacement: '+a+'/'+total+' × '+b+'/'+total+' = '+w+'.\nWithout replacement: '+(total<2?'Two draws are impossible.':a===0?'The first required token is unavailable, so the probability is 0.':a+'/'+total+' × '+Math.max(0,b-Number(x===y))+'/'+(total-1)+' = '+without+'.');
 }
 let m=q.match(/\b(\d+)\s+mod(?:ulo)?\s+(\d+)\b/);
 if(m&&Number(m[2])>0){
  const a=BigInt(m[1]),b=BigInt(m[2]);return a+' mod '+b+' = '+(a%b)+'. Divide '+a+' by '+b+': quotient '+(a/b)+', remainder '+(a%b)+'.';
 }
 m=q.match(/\bgcd\s*\(?\s*(\d+)\s*(?:,|and|\s)\s*(\d+)\s*\)?/);
 if(m){
  let a=BigInt(m[1]),b=BigInt(m[2]);if(!(a||b))return 'gcd(0,0) is convention-dependent; under the usual computational definition it is 0.';
  const rows=[];while(b){rows.push(a+' = '+(a/b)+' × '+b+' + '+a%b);[a,b]=[b,a%b];}
  return 'GCD = '+a+'.\n\nEuclidean divisions:\n'+rows.join('\n');
 }
 m=q.match(/\b([cp])\s*\(\s*(\d+)\s*,\s*(\d+)\s*\)/);
 if(m){
  const n=Number(m[2]),r=Number(m[3]);
  if(r>n)return m[1].toUpperCase()+'('+n+', '+r+') = 0: you cannot choose more distinct items than are available.';
  if(n>100)return 'Try n ≤ 100 for this offline calculator. The formulas are P(n,r)=n!/(n−r)! and C(n,r)=n!/[r!(n−r)!].';
  let p=1n,f=1n;for(let i=0;i<r;i++){p*=BigInt(n-i);f*=BigInt(i+1);}
  return m[1].toUpperCase()+'('+n+', '+r+') = '+(m[1]==='p'?p:p/f)+'.\n\n'+(m[1]==='p'?'Order counts: multiply '+r+' successive choices.':'Order does not count: divide the ordered arrangements '+p+' by '+r+'! = '+f+'.');
 }
 m=q.match(/\b(\d+)\s*(?:×|\bx\b|\*)\s*(\d+)\b/);
 if(m)return m[1]+' × '+m[2]+' = '+(BigInt(m[1])*BigInt(m[2]))+'. If every first choice pairs with every second choice, multiply the counts.';
 m=q.match(/\b(?:set|sets)\b.*?\b(\d+)\s+(?:elements?|members?)\b.*?\bsubsets?\b|\b(?:subsets?|power set)\b.*?\b(\d+)\s+(?:elements?|members?)\b/);
 if(m&&Number(m[1]||m[2])<=100){const n=BigInt(m[1]||m[2]);return 'A set with '+n+' elements has 2^'+n+' = '+(2n**n)+' subsets. Each element can be included or excluded independently.';}
 return '';
}
const ignoredTutor=new Set('what which when how why does do did is are the a an of to in and or can i me please explain kya kyun ka ki ke ko kaise kitne hota hoti hai hain mein main mujhe mujhy batao samjhao se par kya meaning'.split(' '));
function findTutor(query,limit=5){
 const clean=normalizeTutor(query);
 const words=[...new Set(clean.split(' ').filter(x=>x.length>1&&!ignoredTutor.has(x)))];
 return tutorBank.map(row=>{
  const title=normalizeTutor(row[1]),tags=normalizeTutor(row[2]),topic=normalizeTutor(row[0]);
  const t=new Set(title.split(' ')),a=new Set(tags.split(' '));
  let score=clean===title?60:0;
  if(clean.length>3&&title.includes(clean))score+=9;
  if(words.length&&words.every(w=>t.has(w)||a.has(w)))score+=3;
  for(const w of words){if(t.has(w))score+=3;if(a.has(w))score+=2;if(topic===w)score+=1;}
  return {row,score};
 }).filter(item=>item.score>0).sort((a,b)=>b.score-a.score).slice(0,limit).map(item=>item.row);
}
function fallbackTutorReply(query){
 const q=query.toLowerCase().replace(/[’']/g,'');
 if(/\b(2|two)\s*a\b/.test(q)&&/\b(2|two)\s*b\b/.test(q)){
  return 'A bag with 2 A and 2 B has 4 equally likely tokens. P(A)=2/4=1/2. P(AA) with replacement is 1/2×1/2=1/4. Without replacement it is 2/4×1/3=1/6. After the first A is removed, only 1 A remains among 3 tokens.';
 }
 if(/\b(ai|machine learning)\b/.test(q)&&/\b(discrete|connection|relation|connect|link)\b/.test(q)){
  return 'Discrete structures help AI represent choices, rules and connections. Sets collect candidate states, logic filters invalid choices, relations store knowledge, and graphs describe possible moves. For example, an AI route planner uses a graph of stations and edges, then runs BFS for fewest links or Dijkstra for lowest nonnegative cost.';
 }
 const aliases={
 logic:'truth boolean logic gate and xor or switch',quantifiers:'quantifier predicate universal existential',proofs:'proof induction counterexample reasoning',
 sets:'sets set venn intersection union overlap subset',relations:'relations relation transitive symmetry composition order',
 functions:'function mapping bijection injection surjection',counting:'count counting permutation combination product',
 probability:'probability chance outcome bag replacement likelihood',
 recurrences:'recurrence fibonacci recursion sequence',number:'number theory modulus modular modulo gcd remainder',graphs:'graph graphs vertex vertices edges bfs dfs path',
 trees:'tree trees preorder traversal root leaf',coloring:'coloring schedule clash chromatic',algorithms:'algorithm algorithms searching binary search big o',
 sorting:'sorting bubble insertion invariant',ai:'ai a* dijkstra heuristic'
 };
 const words=q.match(/[a-z0-9*]+/g)||[];
 const scored=lessonData.map(row=>[row,aliases[row[0]].split(' ').filter(k=>words.includes(k)).length]).sort((a,b)=>b[1]-a[1]);
 if(!scored[0][1])return 'Try asking for a topic by name, such as sets, graph traversal, truth tables, trees, or probability with replacement. You can also ask how discrete structures connect to AI.';
 const r=scored[0][0];return r[1]+'\n\n'+r[4]+'\n\nExample: '+r[5]+'\n\nAI connection: '+r[7];
}

function tutorReply(query){
 const calculated=calculateTutor(query);
 if(calculated)return calculated;
 const matches=findTutor(query);
 if(matches.length&&!( /\b(ai|artificial intelligence)\b/i.test(query) && /\b(connect|connection|link|relate)\b/i.test(query)))return matches[0][1]+'\n\n'+matches[0][3];
 return fallbackTutorReply(query);
}
let endpoint='';
function tutor(){
 heading('DISCRETE CITY / STUDY HELP','City Guide','Ask about the course. The built-in tutor looks up concepts and examples in this syllabus.');
 const panel=block(view),log=block(panel,'div','ac-chat');log.setAttribute('aria-live','polite');
 const msg=(who,text)=>{const box=block(log,'article','ac-message');add(box,'strong',who);add(box,'p',text);};
 msg('Tutor','Ask a question, or browse '+tutorBank.length+' worked answers. Try “3 A and 2 B: what is P(AA)?”');
 const tools=block(panel,'div','ac-options');
 const form=block(panel,'form','ac-ask');const input=el('input');input.placeholder='Ask a syllabus question';input.setAttribute('aria-label','Ask a syllabus question');input.required=true;input.maxLength=500;
 const send=el('button','Ask','ac-button');send.type='submit';form.append(input,send);
 async function ask(q){
  if(!q||send.disabled)return;
  msg('You',q);input.value='';send.disabled=true;
  if(endpoint){
   try{
    const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,course:'GE 105 Discrete Structures',topics:lessonData.map(r=>({name:r[1],definition:r[4],example:r[5],ai:r[7]}))}),signal:AbortSignal.timeout(12000)});
    if(!response.ok)throw Error('Endpoint failed');
    const data=await response.json();if(typeof data.answer!=='string')throw Error('Missing answer');msg('Connected tutor',data.answer.slice(0,4000));
   }catch{msg('Offline tutor','The configured service was unavailable.\n\n'+tutorReply(q));}
  }else msg('Offline tutor',tutorReply(q));
  related(q);send.disabled=false;input.focus();
 }
 form.onsubmit=e=>{e.preventDefault();ask(input.value.trim());};
 for(const q of ['2 A and 2 B: chances of AA?','How do discrete structures connect to AI?','How does BFS work?'])tools.append(button(q,()=>ask(q)));
 const follow=block(panel,'div','ac-options');
 function related(q){
  follow.replaceChildren();
  const items=findTutor(q,4).filter(row=>normalizeTutor(row[1])!==normalizeTutor(q)).slice(0,3);
  if(items.length){add(follow,'span','Related questions','ac-label');for(const row of items)follow.append(button(row[1],()=>ask(row[1])));}
 }
 const bank=block(panel,'details','ac-nested');
 add(bank,'summary','Browse '+tutorBank.length+' worked questions');
 const filter=el('input');filter.type='search';filter.placeholder='Search questions, e.g. BFS or modulo';filter.setAttribute('aria-label','Search worked questions');bank.append(filter);
 const topics=el('select');topics.setAttribute('aria-label','Filter questions by topic');
 topics.append(el('option','All topics'));
 for(const lesson of lessonData){const option=el('option',lesson[1]);option.value=lesson[0];topics.append(option);}
 bank.append(topics);
 const results=block(bank,'div','ac-question-bank');
 function showBank(){
  const rows=filter.value.trim()?findTutor(filter.value,73):tutorBank;
  const visible=rows.filter(row=>topics.selectedIndex===0||row[0]===topics.value);
  results.replaceChildren();
  add(results,'p',visible.length+' questions found','ac-label');
  for(const row of visible){
   const item=block(results,'details','ac-nested');add(item,'summary',row[1]);add(item,'p',row[3]);item.append(link('Open related lesson','lesson/'+row[0]));
  }
 }
 filter.oninput=topics.onchange=showBank;showBank();
 const settings=block(panel,'details','ac-nested');add(settings,'summary','Connect an AI tutor later');
 add(settings,'p','Enter your own HTTPS server endpoint. The endpoint receives the question and course context by POST and returns a JSON answer field. Put your provider key on your server.');
 const field=el('input');field.placeholder='https://your-server.example/tutor';field.type='url';field.setAttribute('aria-label','Tutor endpoint');field.value=endpoint;settings.append(field);
 const note=feedback(settings,endpoint?'Endpoint configured for this session.':'Offline tutor is active.');
 settings.append(button('Use endpoint',()=>{
  try{const u=new URL(field.value);if(u.protocol!=='https:'&&!(u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname)))throw Error();endpoint=u.href;note.textContent='Endpoint configured for this session. Questions will be sent to that server.';}
  catch{note.textContent='Enter a valid HTTPS endpoint or a localhost development endpoint.';}
 }),button('Use offline tutor',()=>{endpoint='';field.value='';note.textContent='Offline tutor is active.';}));
}
function render(){
 let [section,id]=location.hash.slice(1).split('/');
 if(!['academy','course','lesson','games','game','quiz','tutor'].includes(section)){view.hidden=true;return;}
 view.hidden=false;view.replaceChildren();
 for(const link of document.querySelectorAll('.ac-nav a'))if(link.hash==='#'+section)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
 ({academy:academyHome,course,lesson:()=>lesson(id),games,game:()=>game(id),quiz,tutor})[section]();
 view.scrollIntoView({block:'start',behavior:'instant'});
}
window.addEventListener('hashchange',render);render();
})();
