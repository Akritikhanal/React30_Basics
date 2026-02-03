import Button from "./Button"

function Home() {
    return (
        <>
            <Button name="Register" />
            <Button name="Login" />
            <Button name="Submit" />
            <Button name={1}/>
        </>
    )
}

export default Home
