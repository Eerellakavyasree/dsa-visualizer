let array=[], stack=[], queue=[], list=[], tree=[], graph=[];

const display=document.getElementById("display");

function openDS(type){

document.getElementById("homePage").style.display="none";
document.getElementById("dsPanel").style.display="block";

let title=document.getElementById("dsTitle");
let op=document.getElementById("operations");

op.innerHTML="";
display.innerHTML="";

if(type==="array"){
    title.innerText="Array";

    op.innerHTML=`
        <input id="value" placeholder="Enter Value">

        <button onclick="addArray()">Insert</button>
        <button onclick="delArray()">Delete</button>

        <button onclick="updateElement()">Update</button>
        <button onclick="removeElement()">Remove</button>
        <button onclick="checkEmpty()">Is Empty?</button>
    `;

    displayArray();
}
else if(type==="stack"){
    title.innerText="Stack";

    op.innerHTML=`
        <input id="value" placeholder="Enter Value">

        <button onclick="push()">Push</button>
        <button onclick="pop()">Pop</button>
        <button onclick="peek()">Peek</button>
        <button onclick="isStackEmpty()">Is Empty</button>
        <button onclick="stackSize()">Size</button>
    `;

    displayStack();
}
else if(type==="queue"){
    title.innerText="Queue";

    op.innerHTML=`
        <input id="value" placeholder="Enter Value">

        <button onclick="enq()">Enqueue</button>
        <button onclick="deq()">Dequeue</button>
        <button onclick="frontElement()">Front</button>
        <button onclick="rearElement()">Rear</button>
        <button onclick="isQueueEmpty()">Is Empty</button>
        <button onclick="queueSize()">Size</button>
    `;

    displayQueue();
}
else if(type==="linkedlist"){
    title.innerText="Linked List";

    op.innerHTML=`
        <input id="value" placeholder="Enter Value">

        <button onclick="addNode()">Insert</button>
        <button onclick="removeNode()">Delete Last</button>
        <button onclick="searchNode()">Search</button>
        <button onclick="updateNode()">Update</button>
        <button onclick="isListEmpty()">Is Empty</button>
        <button onclick="listSize()">Size</button>
    `;

    displayList();
}
else if(type==="tree"){
    title.innerText="Tree";

    op.innerHTML=`
        <input id="value" placeholder="Enter Value">

        <button onclick="addTree()">Insert</button>
        <button onclick="deleteTree()">Delete Last</button>
        <button onclick="searchTree()">Search</button>
        <button onclick="treeSize()">Size</button>
        <button onclick="isTreeEmpty()">Is Empty</button>
    `;

    displayTree();
}
else if(type==="graph"){
    title.innerText="Graph";

    op.innerHTML=`
        <input id="value" placeholder="Enter Node">

        <button onclick="addGraph()">Add Node</button>
        <button onclick="removeGraph()">Remove Node</button>
        <button onclick="searchGraph()">Search</button>
        <button onclick="graphSize()">Size</button>
        <button onclick="isGraphEmpty()">Is Empty</button>
    `;

    displayGraph();
}

else if(type==="queue"){
title.innerText="Queue";
op.innerHTML=`<input id="value"><button onclick="enq()">Enqueue</button><button onclick="deq()">Dequeue</button>`;
displayQueue();
}

else if(type==="linkedlist"){
title.innerText="Linked List";
op.innerHTML=`<input id="value"><button onclick="addNode()">Insert</button><button onclick="removeNode()">Delete</button>`;
displayList();
}

else if(type==="tree"){
title.innerText="Tree";
op.innerHTML=`<input id="value"><button onclick="addTree()">Insert</button>`;
displayTree();
}

else if(type==="graph"){
title.innerText="Graph";
op.innerHTML=`<input id="value"><button onclick="addGraph()">Add</button>`;
displayGraph();
}
}

function goHome(){
document.getElementById("homePage").style.display="block";
document.getElementById("dsPanel").style.display="none";
}

function addArray(){
array.push(+document.getElementById("value").value);
displayArray();
}

function delArray(){
array.pop();
displayArray();
}

// Update Element
function updateElement() {
    let index = parseInt(prompt("Enter index to update:"));
    let value = parseInt(prompt("Enter new value:"));

    if (index >= 0 && index < array.length) {
        array[index] = value;
        displayArray();
        alert("Element updated successfully!");
    } else {
        alert("Invalid index!");
    }
}

// Remove Element
function removeElement() {
    let value = parseInt(prompt("Enter value to remove:"));

    let index = array.indexOf(value);

    if (index !== -1) {
        array.splice(index, 1);
        displayArray();
        alert("Element removed successfully!");
    } else {
        alert("Element not found!");
    }
}

// Check Empty
function checkEmpty() {
    if (array.length === 0) {
        alert("Array is Empty");
    } else {
        alert("Array is NOT Empty");
    }
}

// Display Array
function displayArray() {
    document.getElementById("arrayDisplay").innerHTML =
        arr.length ? arr.join(" , ") : "Array is Empty";
}
function displayArray(){
display.innerText="Array: "+array;
}

function push(){
stack.push(+document.getElementById("value").value);
displayStack();
}

function pop(){
stack.pop();
displayStack();
}
function peek(){
    if(stack.length===0){
        alert("Stack is Empty");
    }else{
        alert("Top Element: " + stack[stack.length-1]);
    }
}

function displayStack(){
display.innerText="Stack: "+stack;
}

function isStackEmpty(){
    if(stack.length===0){
        alert("Stack is Empty");
    }else{
        alert("Stack is NOT Empty");
    }
}
function stackSize(){
    alert("Stack Size: " + stack.length);
}
function enq(){
queue.push(+document.getElementById("value").value);
displayQueue();
}
function enq(){
    let value=document.getElementById("value").value;
    queue.push(value);
    displayQueue();
}

function deq(){
    if(queue.length===0){
        alert("Queue Underflow");
        return;
    }

    queue.shift();
    displayQueue();
}

function frontElement(){
    if(queue.length===0){
        alert("Queue is Empty");
    }else{
        alert("Front Element: " + queue[0]);
    }
}

function rearElement(){
    if(queue.length===0){
        alert("Queue is Empty");
    }else{
        alert("Rear Element: " + queue[queue.length-1]);
    }
}

function isQueueEmpty(){
    if(queue.length===0){
        alert("Queue is Empty");
    }else{
        alert("Queue is NOT Empty");
    }
}

function queueSize(){
    alert("Queue Size: " + queue.length);
}

function displayQueue(){
    display.innerText = "Queue: " + queue.join(" <- ");
}
function addNode(){
    let value=document.getElementById("value").value;
    list.push(value);
    displayList();
}

function removeNode(){
    if(list.length===0){
        alert("Linked List is Empty");
        return;
    }

    list.pop();
    displayList();
}

function searchNode(){
    let value=prompt("Enter value to search:");

    let index=list.indexOf(value);

    if(index!==-1){
        alert("Element Found at Position: " + (index+1));
    }else{
        alert("Element Not Found");
    }
}

function updateNode(){
    let index=parseInt(prompt("Enter position to update:"))-1;
    let value=prompt("Enter new value:");

    if(index>=0 && index<list.length){
        list[index]=value;
        displayList();
        alert("Node Updated Successfully");
    }else{
        alert("Invalid Position");
    }
}

function isListEmpty(){
    if(list.length===0){
        alert("Linked List is Empty");
    }else{
        alert("Linked List is NOT Empty");
    }
}

function listSize(){
    alert("Linked List Size: " + list.length);
}

function displayList(){
    if(list.length===0){
        display.innerText="Linked List: Empty";
    }else{
        display.innerText="Linked List: " + list.join(" -> ") + " -> NULL";
    }
}



function displayList(){
display.innerText="Linked List: "+list.join(" -> ");
}
function addGraph(){
    let value=document.getElementById("value").value;

    if(value===""){
        alert("Enter a node");
        return;
    }

    graph.push(value);
    displayGraph();
}

function removeGraph(){
    let value=prompt("Enter node to remove:");

    let index=graph.indexOf(value);

    if(index!==-1){
        graph.splice(index,1);
        displayGraph();
        alert("Node Removed");
    }else{
        alert("Node Not Found");
    }
}

function searchGraph(){
    let value=prompt("Enter node to search:");

    if(graph.includes(value)){
        alert("Node Found");
    }else{
        alert("Node Not Found");
    }
}

function graphSize(){
    alert("Total Nodes: " + graph.length);
}

function isGraphEmpty(){
    if(graph.length===0){
        alert("Graph is Empty");
    }else{
        alert("Graph is NOT Empty");
    }
}

function displayGraph(){
    if(graph.length===0){
        display.innerText="Graph: Empty";
    }else{
        display.innerText="Graph Nodes: " + graph.join(" ↔ ");
    }
}

function addTree(){
    let value=document.getElementById("value").value;

    if(value===""){
        alert("Enter a value");
        return;
    }

    tree.push(value);
    displayTree();
}

function deleteTree(){
    if(tree.length===0){
        alert("Tree is Empty");
        return;
    }

    tree.pop();
    displayTree();
}

function searchTree(){
    let value=prompt("Enter value to search:");

    if(tree.includes(value)){
        alert("Node Found");
    }else{
        alert("Node Not Found");
    }
}

function treeSize(){
    alert("Number of Nodes: " + tree.length);
}

function isTreeEmpty(){
    if(tree.length===0){
        alert("Tree is Empty");
    }else{
        alert("Tree is NOT Empty");
    }
}


function displayTree(){

if(tree.length===0){
display.innerText="Tree: Empty";
return;
}

let html=`<div class="treeContainer">`;

let level=0;
let i=0;

while(i<tree.length){

let count=Math.pow(2,level);
let nodes=tree.slice(i,i+count);

html+=`<div class="treeLevel">`;

nodes.forEach(n=>{
html+=`<div class="treeNode">${n}</div>`;
});

html+=`</div>`;

i+=count;
level++;
}

html+=`</div>`;

display.innerHTML=html;
}