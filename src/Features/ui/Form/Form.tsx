import React, {ChangeEvent, useState} from 'react';
import {Input}from "../../../Shared/ui";
import Button from "../../../Shared/ui/Button/Button";

const Form = () => {
    const [formInputs,setFormInputs] = useState({
        email: '',
        password:'',
        repeatPassword:''
    })

    const ValidateForm = (formData):boolean => {

    }

    const HandleForm = () => {

    }
    return (
        <form>
            <Input value={formInputs.email} onInput={(e:ChangeEvent<HTMLInputElement>) => {setFormInputs({...formInputs, email: e.target.value})}}/>
            <Input value={formInputs.password}/>
            <Input value={formInputs.repeatPassword}/>
            <Button >Отправить</Button>
        </form>
    );
};

export default Form;