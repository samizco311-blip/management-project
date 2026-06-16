export const userbd = [
    {id: 1, username: "daniel", password: "123456"},
     {id: 2, username: "james", password: "311456"},
      {id: 3, username: "kabira", password: 1234}
]

export const initialclients = [
    {id:1 , name: "alice smith", email: "alice@gmail.com", company: "acme corp"},
    {id:2, name: "bob johnson", email: "bobjohn@gmail.com", company: "globex inc"}
]

export const initialinvoices = [
    {id: 101, clientid: 1, description: "website redesign", amount: 1500, ispaid: true},
    {id: 102, clientid: 2, description: "seo consultant", amount: 800, ispaid: true}
]

 export const formatMoney = (amt) =>{
        return new Intl.NumberFormat("en-uk", {style:"currency", currency: "USD",}).format(amt);
    };