function handleClick(event) {
    console.log("Hello User!!!");
    console.log(event);
    
}

function handleMouseOver(){
    console.log("Bye User!!!");
}

function handleDblClick(){
    console.log("Double click!!");
    
}
export default function Button() {
    return (
        <div>
            <button onClick={handleClick}> Click me!</button>
            {/* <p onClick={printBye}>This para is for event demo</p> */}
            <p onMouseOver={handleMouseOver}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus aut, est nihil quas blanditiis fugit omnis sapiente unde necessitatibus aperiam! Dolore blanditiis, expedita quo suscipit pariatur architecto et aut repellat magnam velit voluptas. Minima necessitatibus voluptates et ea. Nesciunt enim blanditiis, dignissimos autem veritatis tempora.</p>
            <button onDoubleClick={handleDblClick}>Double click me!!</button>
        </div>
    )
} 