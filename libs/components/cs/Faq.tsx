import { useState } from "react";
import { Accordion, AccordionDetails, AccordionSummary, Box, Stack } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const categories = [
  { value: "property", label: "Property" },
  { value: "payment", label: "Payment" },
  { value: "buyers", label: "For Buyers" },
  { value: "agents", label: "For Agents" },
  { value: "membership", label: "Membership" },
  { value: "community", label: "Community" },
  { value: "other", label: "Other" },
];

// Hozircha hard code: keyin backend'dan keladi
const faqs: any = {
  property: [
    { question: "Are the properties displayed on the site reliable?", answer: "Properties are uploaded by agents. Always check the details with the agent before you decide." },
    { question: "What types of properties do you offer?", answer: "Apartments, houses and villas." },
    { question: "How can I search for properties on your website?", answer: "Open the Properties page and use the filter: location, type, rooms, square meter and price." },
    { question: "Do you provide assistance for first-time homebuyers?", answer: "Yes, choose an agent on the Agents page and ask them your questions." },
    { question: "What should I consider when buying a property?", answer: "Location, price, condition of the property and its documents." },
    { question: "How long does the home-buying process typically take?", answer: "It depends on the property and its documents. The agent can give you a clearer estimate." },
    { question: "What happens if I encounter issues with the property after purchase?", answer: "Contact the agent who sold the property first, then write to our CS center." },
    { question: "Do you offer properties in specific neighborhoods?", answer: "Yes, choose the city you need in the Location filter." },
    { question: "Can I sell my property through your website?", answer: "Yes, agents can upload properties and sell them on Nestar." },
    { question: "What if I need help understanding legal aspects of property purchase?", answer: "We recommend talking to a qualified lawyer before you sign any document." },
  ],
  payment: [
    { question: "How can I make the payment?", answer: "Payment terms are agreed directly with the agent of the property." },
    { question: "Are there any additional fees for using your services?", answer: "Browsing properties is free. Ask the agent about any other costs before you sign." },
    { question: "Is there an option for installment payments?", answer: "It depends on the property. Ask the agent if installments are possible." },
    { question: "Is my payment information secure on your website?", answer: "We do not ask for card details on the website." },
    { question: "Can I make payments online through your website?", answer: "Not at the moment. Payments are made directly between the buyer and the agent." },
    { question: "What happens if there's an issue with my payment?", answer: "Contact the agent first, then write to our CS center." },
    { question: "Do you offer refunds for payments made?", answer: "Refund terms depend on your contract with the agent." },
    { question: "Are there any discounts or incentives for early payments?", answer: "Some agents may offer them. Ask the agent of the property." },
    { question: "How long does it take for payments to be processed?", answer: "It depends on your bank and the payment method." },
    { question: "Are there penalties for late payments?", answer: "It depends on your contract. Read its terms carefully before you sign." },
  ],
  buyers: [
    { question: "What should buyers pay attention to?", answer: "Location, price, condition of the property and its documents." },
    { question: "How can I determine if a property is within my budget?", answer: "Use the price filter on the Properties page and add taxes, repairs and other costs." },
    { question: "What documents do I need to provide when purchasing a property?", answer: "Usually an identity document. The agent can tell you the full list for your case." },
    { question: "What factors should I consider when choosing a neighborhood?", answer: "Transport, schools, shops, safety and distance to your work." },
    { question: "Can I negotiate the price of a property?", answer: "Yes, you can discuss the price with the agent." },
    { question: "What are some red flags to watch out for when viewing properties?", answer: "Damp walls, cracks, missing documents and pressure to pay quickly." },
    { question: "Do you provide assistance with property inspections?", answer: "Not directly. We recommend hiring an independent inspector." },
    { question: "How long does it typically take to find the right property?", answer: "It depends on your budget and requirements." },
    { question: "What are the advantages of using a real estate agent when buying a property?", answer: "An agent knows the market, helps with documents and negotiates for you." },
    { question: "What happens if I change my mind about a property after making an offer?", answer: "It depends on what you have signed. Check the terms before you make an offer." },
  ],
  agents: [
    { question: "What do I need to do if I want to become an agent?", answer: "Choose the agent type when you sign up." },
    { question: "What qualifications do I need to become a real estate agent?", answer: "Requirements depend on your country. Check the local licensing rules." },
    { question: "How do I find clients as a new real estate agent?", answer: "Complete your profile, upload quality properties and be active in the Community." },
    { question: "What are some effective marketing strategies for selling properties?", answer: "Good photos, a clear description and a fair price." },
    { question: "How do I handle negotiations with buyers and sellers?", answer: "Listen to both sides, stay honest and write down what was agreed." },
    { question: "What should I do to stay updated with market trends and changes?", answer: "Follow real estate news and compare prices on the Properties page." },
    { question: "How do I handle difficult clients or situations?", answer: "Stay calm and polite. If you need help, write to our CS center." },
    { question: "What tools and technologies should I utilize as a real estate agent?", answer: "A good camera, a calendar and a simple client list are enough to start." },
    { question: "How do I ensure compliance with real estate laws and regulations?", answer: "Follow the local laws and ask a qualified lawyer when you are not sure." },
    { question: "What strategies can I use to grow my real estate business?", answer: "Collect good reviews, answer quickly and keep your properties up to date." },
  ],
  membership: [
    { question: "Do you have a membership service on your site?", answer: "You can sign up for a free account. There is no paid membership at the moment." },
    { question: "What are the benefits of becoming a member on your website?", answer: "Members can like properties, write comments and post in the Community." },
    { question: "Is there a fee associated with becoming a member?", answer: "No, signing up is free." },
    { question: "Will membership provide access to exclusive content or features?", answer: "Some features, such as writing articles, are only for registered members." },
    { question: "How can I sign up for a membership on your site?", answer: "Press Login / Register at the top of the page and fill in the form." },
    { question: "Do members receive discounts on property listings or services?", answer: "Not at the moment." },
    { question: "Are there plans to introduce a membership program in the future?", answer: "We will announce any news in the Notice section." },
    { question: "What kind of content or benefits can members expect if a membership program is introduced?", answer: "It is not decided yet. Details will appear in the Notice section." },
    { question: "Do you offer a premium membership option on your platform?", answer: "Not at the moment." },
    { question: "Will membership grant access to exclusive deals or discounts?", answer: "Not at the moment. Follow the Notice section for updates." },
  ],
  community: [
    { question: "What should I do if there is abusive or criminal behavior in the community section?", answer: "Report it to our CS center. If someone is in danger, contact the police first." },
    { question: "How can I participate in the community section of your website?", answer: "Log in, open the Community page and press Write." },
    { question: "Are there guidelines for posting?", answer: "Be polite, choose the right board and do not post spam." },
    { question: "What should I do if I encounter spam or irrelevant posts?", answer: "Write to our CS center and send the link to the post." },
    { question: "Can I connect with other members outside of the community section?", answer: "Yes, but be careful when you share personal details." },
    { question: "Can I share personal experiences or recommendations?", answer: "Yes, use the Recommendation board." },
    { question: "How can I ensure privacy?", answer: "Do not post your phone number, address or documents." },
    { question: "How can I contribute positively?", answer: "Share useful experience and answer other members' questions." },
    { question: "What if I notice misinformation?", answer: "Leave a polite comment with a correct source or write to our CS center." },
    { question: "Are there moderators?", answer: "Our CS center checks the posts that members report." },
  ],
  other: [
    { question: "Who should I contact if I want to buy your site?", answer: "Please write to our CS center." },
    { question: "Can I advertise my services on your website?", answer: "Please write to our CS center with details of your service." },
    { question: "Are there sponsorship opportunities available on your platform?", answer: "Please send your offer to our CS center." },
    { question: "Can I contribute guest posts or articles to your website?", answer: "Yes, registered members can write articles in the Community." },
    { question: "Is there a referral program for recommending your website to others?", answer: "Not at the moment." },
    { question: "Do you offer affiliate partnerships for promoting your services?", answer: "Not at the moment." },
    { question: "Can I purchase merchandise related to your website?", answer: "Not at the moment." },
    { question: "Are there any job openings or opportunities to work with your team?", answer: "Open positions will be announced in the Notice section." },
    { question: "Do you host events or webinars related to real estate?", answer: "Events are announced in the Notice section." },
    { question: "Can I request custom features or functionalities for your website?", answer: "Yes, send your idea to our CS center." },
  ],
};

const Faq = () => {
  const [category, setCategory] = useState<string>("property");
  // Ochiq turgan savolning raqami, hammasi yopiq bo'lsa null
  const [expanded, setExpanded] = useState<number | null>(null);

  const categoryHandler = (value: string) => {
    setCategory(value);
    setExpanded(null);
  };

  return (
    <Stack className={"faq-content"}>
      <Box component={"div"} className={"categories"}>
        {categories.map((ele) => (
          <button
            key={ele.value}
            className={ele.value === category ? "active" : ""}
            onClick={() => categoryHandler(ele.value)}
          >
            {ele.label}
          </button>
        ))}
      </Box>

      <Stack className={"faq-list"}>
        {faqs[category].map((faq: any, index: number) => (
          <Accordion
            key={faq.question}
            elevation={0}
            disableGutters
            expanded={expanded === index}
            onChange={() => setExpanded(expanded === index ? null : index)}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <span className={"badge"}>Q</span>
              <span className={"question"}>{faq.question}</span>
            </AccordionSummary>
            <AccordionDetails>
              <span className={"badge answer-badge"}>A</span>
              <span className={"answer"}>{faq.answer}</span>
            </AccordionDetails>
          </Accordion>
        ))}
      </Stack>
    </Stack>
  );
};

export default Faq;
