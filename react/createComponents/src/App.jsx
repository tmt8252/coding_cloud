export default function App() {

    const person = "Chagan"

    return (
        <>
            <div style={
                { backgroundColor: "red", color: 'white', width: 500 }
            }>
                <h1>Hello {person}!</h1>
                {/* <MyFunc /> */}
            </div>

            <div>
                <h1 className="myClass">My name is {person}</h1>
            </div>
        </>
    )
}

// export default App

// =====================================

// export const Chagan = () => {
//     return <h1>Hello Chagan!</h1>
// }

// export default Chagan

// ====================================

// function MyFunc() {
//     return <h1>Chagan is not chapri</h1>
// }