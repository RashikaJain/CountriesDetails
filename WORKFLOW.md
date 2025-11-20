# Node setup 
In the node setup, we used parcel which bundles various frameworks and libraries with babel helping us to write jsx and html in a production. 

## React, React-dom and other libraries 
We installed and import these to work flowlessly 

# React hooks used 
### useState : 
it returns an array [variable,func] ist is a variable and func is  a function.
Behind the scenes, it returns a closure function that is func and variable is the variable that the closure function updates every time.
The component which uses it renders it not the whole webpage needs to be refreshed when the **variable** updates.

### useEffect : 
When we wish the variable to change or a piece of code to run while some other value gets updates, we use it 

takes a function and an array []
.If the array is empty. no matter what it will run only once, but if we have some parameters inside it first runs when the page renders(always renders once), then, when the params get updated.

### Link , to and state 
**Link and to** in react is used in replacement of **a and href**.
as **a and href** reloads the page while going from one to other page. but **Link and to** does not reloads the page making it more effecient.**state** on the other hand is used to pass some data to the file passed in **link** to access the data

### uselocation : 
data passed by **link** to the file passed in link is accepted using the link 

**->**  returns an object containing the key stat.This key contains the data

### useParams : 
It's another function that gets the value from the params. when we do dynamic url assignment using ":/country" let's say the country can be replaced with any value and use params will return **{country : value_with_which_it_is_replaced}**

### useOutletContext() : 
It returns the date passed to outlet (describes the data called on subrouting. There we can pass the data using context={data}). 

### local storage : 
local storage is the browser storage. we can store anda retrieve the data from there. Not widely used but can be very helpful sometimes specially in small scale applications.

#### data is always added in local storage in form of key and value pair 

#### to add the data :
localstorage.setItem('key' : 'value');

#### to get this data :
localstorage.getItem('key')  => returns the value corresponding the key

###  **Note :** 
**If the key exists, you get the stored string value.**

**If the key does NOT exist, the Web Storage API is designed to return null, not undefined.**

Here are detailed notes in English from the video "How to Work with the React Context API? | The Complete React Course | Ep.28" by Anurag Singh (ProCodrr):

---
Overview:
This video explains React Context API in depth, showing how to create and use your own Context in a React project. The code example revolves around creating a theme context (for dark/light mode) and refactoring it for better reusability and cleanliness.
---

INTRODUCTION

- The previous project added dark and light mode functionality, saving the mode to local storage to persist it across refreshes.
- The earlier solution used React Router’s Outlet and passed a context, but only in a basic way.
- This video aims to teach how to create your own context in React and use it more powerfully.
---

WHEN TO USE CONTEXT?

- Context solves the problem of “prop drilling”—passing props through many layers of components, which gets messy and hard to maintain.
- When you need to share data (like theme, authentication info, user state) across deeply nested components, Context is ideal.
---

BASIC CONTEXT CREATION

- Create a folder, e.g. contexts, to store different context files (theme, user, etc.).
- To create a context:
	- Use createContext()in a new file; e.g. ThemeContext.js:
- To use it in components:
	- Import and wrap your desired component tree with ThemeContext.Provider.
	- Pass a value prop.
	- Nested components can access this “context” using the useContext(ThemeContext)hook.
---

SIMPLE vs STATEFUL CONTEXT

- Creating context with only a static value is pointless if you need dynamic updates (like switching dark/light).
- To use state, you must create state variables in a component, not in the context file itself.
- Typical flow:
	1. In the main app component, create the state (e.g. const [dark, setDark] = useState(false))
	2. Pass both value and update function into the provider:
---

CLEANING UP & REFACTORING

- Rather than manage state in the app root and manually wrap with the provider, you can create a higher-order component or a wrapper function for clarity and reusability.
- Create a ThemeProvidercomponent:
- Then wrap your component tree with <ThemeProvider>in your App.js.
---

USING CONTEXT IN CHILD COMPONENTS

- Any component inside <ThemeProvider>can simply call:
  
  to access and modify theme state—no prop drilling needed.
---

BENEFITS AND FINAL STRUCTURE

- All theme state and logic are encapsulated in a single, reusable provider file.
- Keeps the App root clean and the codebase easy to maintain.
- The same approach applies to other global data (user, language, etc.).
---

CONCLUSION

- Context API is powerfulfor global state management across nested components.
- Remember: Don’t overuse Context for everything—it’s for truly global state.
- Basic setup is simple, and cleaning up into a Provider component leads to best practices.
- For more advanced state logic within Context (like combining multiple pieces of state), use a custom hook (demonstration in a future video).
---

KEY TAKEAWAYS

- Createa new context using createContext().
- Manage statewithin a Provider component, notinside the context file.
- Wrapyour application/components using Provider.
- Access contextin children using the useContext()hook.
- Refactorfor clarity and maintainability into provider wrappers.
- Avoid prop drilling—use Context for state shared deeply or widely.
---

Extra:

- The complete code for this section is linked at:
  https://github.com/procodrr/react-course/tree/main/28_context-api
---

Summary Table: Core Steps

Step
What To Do
Create Context
const Context = createContext()
Provider State
Manage state using useStatein a Providercomponent
Wrap Components
Use <Context.Provider value={...}>around your component tree
Access In Child
const value = useContext(Context)in any nested component
Refactor for Reuse
Make a reusable Providercomponent to keep App clean

---

If you need code snippets or examples adapted for your own project, let me know!

<ThemeContext.Provider value={{dark, setDark}}>
  {/* children */}
</ThemeContext.Provider>

if we do this , what we pass in <App/>
If you wrap your component tree with:

```
jsx
<ThemeContext.Provider value={{dark, setDark}}>


  {/* children */}


</ThemeContext.Provider>

```

You typically do this in your main app entry point(often in App.jsor wherever you structure your React component tree).


How to Pass in <App />

What gets passed as children to the Provider is your whole application, usually the <App />component.
So, in your index.jsor main.jsx, it looks like this:
```
jsx
import React from 'react';


import ReactDOM from 'react-dom';


import App from './App';


import { ThemeContext } from './ThemeContext'; // or your provider import




// Assume dark and setDark are state variables created here (or via a provider component)




// WRONG: You cannot create state directly here unless you use a wrapper/provider component


// Instead, create a ThemeProvider as shown in the detailed notes




// Example with a ThemeProvider wrapping App (Recommended)


import ThemeProvider from './ThemeProvider';




ReactDOM.render(


  <React.StrictMode>


    <ThemeProvider>


      <App />


    </ThemeProvider>


  </React.StrictMode>,


  document.getElementById('root')


);

```

Or if you use the Provider directly:

You need to lift the darkand setDarkstate up where the provider wraps <App />:

```
jsx
import React, { useState } from 'react';


import ReactDOM from 'react-dom';


import App from './App';


import { ThemeContext } from './ThemeContext';




// This is NOT recommended—better to use a ThemeProvider component


function Main() {


  const [dark, setDark] = useState(false);


  return (


    <ThemeContext.Provider value={{ dark, setDark }}>


      <App />


    </ThemeContext.Provider>


  );


}




ReactDOM.render(


  <React.StrictMode>


    <Main />


  </React.StrictMode>,


  document.getElementById('root')


);

```

Summary:

- What do you pass in <App />?
  You don't pass anything special to <App />itself.
  You wrap <App />inside your <ThemeContext.Provider>(or custom <ThemeProvider>) so that all components inside <App />can access the context.

In most setups, ThemeContext.Providerwraps <App />, not the other way around. Nothing special or extra is passed as props into <App />—the context is available through the wrapping.

will <App/> gets rendered as in array 

what is we have more than one elements in children components ?
No, <App />does not get rendered as an arrayjust because it’s a child of <ThemeContext.Provider>.


How Children Are Rendered

- In React, the childrenprop can be a single element, an array of elements, a fragment, or even text.
- When you wrap multiple components inside a Provider (or any parent), React automatically handles rendering all the children—single or multiple.

Example: Multiple Children

```
jsx
<ThemeContext.Provider value={{dark, setDark}}>


  <App />


  <Header />


  <Footer />


</ThemeContext.Provider>

```
- Here, childrenis an array of three elements(<App />, <Header />, <Footer />).
- React will render all of themas siblings under the Provider.
- Internally, the Provider doesn’t care if childrenis an array, a Fragment, or a single node—it just passes context down.

Example: Passing with Fragment


Often, you’ll use a Fragment to group multiple children:

```
jsx
<ThemeContext.Provider value={{dark, setDark}}>


  <>


    <App />


    <Header />


    <Footer />


  </>


</ThemeContext.Provider>

```
- Still, React sees this as an array of children and renders them all.

Summary Table

Situation
Children Rendered
Single child <App />
Renders <App />only
Multiple children
Renders all as siblings
Children as Fragment
Renders all in fragment
You do NOT have to change anything in how you use Provider:
Just ensure all elements you want to receive context are wrapped inside <ThemeContext.Provider>.
React handles the array or fragment logic for you—each child will get access to the context.
