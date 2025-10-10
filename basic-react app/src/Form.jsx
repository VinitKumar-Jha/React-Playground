function handleSubmitForm(event) {
     event.preventDefault();
    console.log("Form is submitted");

}


export default function Form() {
    return (
        <form onSubmit={handleSubmitForm}>
            <input placeholder="Write Something" />
            <button >Submit</button>
        </form>
    )
}