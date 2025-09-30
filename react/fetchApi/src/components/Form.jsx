import React, { useState } from 'react'

const Form = () => {

    let [record, setRecord] = useState({
        name: '',
        email: '',
        pass: ''
    })
    const regHandler = (e) => {
        e.preventDefault()
        console.log(record)
        setRecord({
            name:"",
            email:"",
            pass:""
        })
    }

    const submitForm = (e) => {
        let { name, value } = e.target
        setRecord({...record , [name] : value})
    }
    return (
        <>
            <form action="" onSubmit={regHandler}>

                <input type="text" name='name' value={record.name} onChange={submitForm} />
                <input type="email" name='email' value={record.email} onChange={submitForm} />
                <input type="password" name='pass' value={record.pass} onChange={submitForm} />
                <input type="submit" value={"submit"} />
            </form>

        </>
    )
}

export default Form