function customRender(reactVision,root){
    // const element=document.createElement(reactVision.type);
    // element.innerHTML=reactVision.children;
    // element.setAttribute('href',reactVision.props.href);
    // element.setAttribute('target',reactVision.props.target);
    // root.appendChild(element);

    //alternate Way
    const element=document.createElement(reactVision.type);
    element.innerHTML=reactVision.children;
    for (const key in reactVision.props) {
        if(key==='children') continue;
        element.setAttribute(key,reactVision.props[key]);
    }
    root.appendChild(element);
}

const reactVision={//react kaise dekhta h jb koi component return hota h
    type:'a',
    props:{
        href:'https://google.com',
        target:'blank'
    },
    children:'click to visit google'
}



const root=document.getElementById('root');

customRender(reactVision,root);
