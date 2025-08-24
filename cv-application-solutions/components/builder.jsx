import "./builder.css"
export default function Builder({ fullName, nameChange, email, emailChange, phone, phoneChange, city, cityChange }) {
    return (
        <div className="form-container">
            <div className="template-loader">
                <button className="clear-resume"><i className="fa-solid fa-trash"></i>Clear Resume</button>
                <button className="load-example">Load Example</button>
            </div>
            <form className="personal-details">
                <div><input type="text" placeholder="First and last name" value={fullName} onChange={nameChange} /></div>
                <div><input type="email" placeholder="Enter email" value={email} onChange={emailChange}/></div>
                <div><input type="tel" placeholder="Enter phone number" value={phone} onChange={phoneChange}/></div>
                <div><input type="text" placeholder="City, Country" defaultValue="London, UK" value={city} onChange={cityChange}/></div>
            </form>
        </div>
    );
}
