import "../styles/FAQ.css";
import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

function FAQ() {

    const faqs = [

        {
            question: "What is CodeForge?",
            answer:
                "CodeForge is a web-based application that helps developers identify, analyze and fix programming errors using Artificial Intelligence."
        },

        {
            question: "Which programming languages are supported?",
            answer:
                "Currently the application supports Java, Python, C, C++ and JavaScript."
        },

        {
            question: "How do I debug my code?",
            answer:
                "Select a programming language, write or upload your source code, then click the Debug button."
        },

        {
            question: "Can I upload a source code file?",
            answer:
                "Yes. You can upload supported source code files directly into the editor."
        },

        {
            question: "What is the AI Explanation section?",
            answer:
                "It explains the detected error and helps you understand why the problem occurred."
        },

        {
            question: "What is the Suggested Fix section?",
            answer:
                "It provides recommendations to resolve the detected error."
        },

        {
            question: "Can I copy or download the corrected code?",
            answer:
                "Yes. The corrected code can be copied or downloaded for future use."
        },

        {
            question: "What is Debug History?",
            answer:
                "Debug History stores your previous debugging sessions for future reference."
        }

    ];

    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {

        if(activeIndex === index){

            setActiveIndex(null);

        }else{

            setActiveIndex(index);

        }

    };

    return(

        <div className="faq-page">

            <div className="faq-header">

                <h1>Frequently Asked Questions</h1>

                <p>
                    Find answers to common questions about CodeForge.
                </p>

            </div>

            <div className="faq-container">

                {

                    faqs.map((faq,index)=>(

                        <div className="faq-item" key={index}>

                            <div
                                className="faq-question"
                                onClick={()=>toggleFAQ(index)}
                            >

                                <h3>{faq.question}</h3>

                                {

                                    activeIndex===index ?

                                    <FaMinus/>

                                    :

                                    <FaPlus/>

                                }

                            </div>

                            {

                                activeIndex===index && (

                                    <div className="faq-answer">

                                        <p>{faq.answer}</p>

                                    </div>

                                )

                            }

                        </div>

                    ))

                }

            </div>

        </div>

    );

}

export default FAQ;