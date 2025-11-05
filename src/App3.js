import { useState } from "react";

export default function Form() {
    const [person, setPerson] = useState(
        {
            firstName: "Barbara",
            lastName: "Hepworth",
            email: "bhepworth@sculpture.com",
            // 嵌套对象
            artwork: {
                title: 'Blue Nana',
                city: 'Hamburg',
                image: 'https://i.imgur.com/Sd1AgUOm.jpg',
            }
        }
    );
    function handleFirstNameChange(e) {
        setPerson(
            {
                ...person, // Copy the old fields
                firstName: e.target.value // But override this one
            }
        );
    }
    function handleLastNameChange(e) {
        setPerson({ ...person, lastName: e.target.value });
    }
    function handleEmailChange(e) {
        setPerson({ ...person, email: e.target.value });
    }
    function handleTitleChange(e) {
        setPerson({
            ...person,
            artwork: {
                ...person.artwork,
                title: e.target.value
            }
        });
    }
    return (
        <>
            <label>
                First Name:
                <input type="text" value={person.firstName} onChange={handleFirstNameChange} />
            </label>
            <br />
            <label>
                Last Name:
                <input type="text" value={person.lastName} onChange={handleLastNameChange} />
            </label>
            <br />
            <label>
                Email:
                <input type="email" value={person.email} onChange={handleEmailChange} />
            </label>
            <br />
            <p>
                {person.firstName}{' '}
                {person.lastName}{' '}
                ({person.email})
            </p>
            <label>
                City:嵌套对象测试
                <input
                    value={person.artwork.title}
                    onChange={handleTitleChange}
                />
            </label>
            <br />
        </>
    );
}