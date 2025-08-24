import './cv.css'

//I've taken inspiration from someone else's design. So the look and text might be similar.
export default function CV({fullName, email, phone, city}) {
    return (
        <div>
            <div id='section1'>
                <h1>{fullName}</h1>
                <p>{email}</p>
                <p>{phone}</p>
                <p>{city}</p>
            </div>

            <div id='section2'>
                <div>
                    <h3 class="">Education</h3>
                    <div class="education-info">
                        {/* This is the group for education Clone Each Div For Every Education */}
                        <div class="education-info-group"> 
                            <p class="dates">08/2020<span> – </span>present</p>
                            <p>New York City, US</p>
                        </div>
                        <div class="education-info-group">
                            <p class="education-info-schoolName">London City University</p>
                            <p class="education-info-degree">Bachelors in Economics</p>
                        </div>
                        {/* End of Education Group */}
                    </div>
                </div>

                {/* This is the group for Experience. Clone and modify this */}
                <div class="">
                    <h3 class="">Professional Experience</h3>
                    <div class="experience-info">
                        <div class="experience-info-group">
                            <p class="dates">08/2020<span> – </span>present</p>
                            <p>New York City, US</p>
                        </div>
                        <div class="">
                            <p class="">Umbrella Inc.</p>
                            <p class="">UX &amp; UI Designer</p>
                            <p class="">Designed and prototyped user interface patterns for various clients in various industries, ranging from self-service apps within the telecommunications-sector to mobile games for IOS and Android</p>
                        </div>
                    </div>
                </div>
                {/* End Of Experience Group */}
            </div>
        </div>
    )
}
