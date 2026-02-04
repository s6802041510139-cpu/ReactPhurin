import petchkeyy from'../Image/Image (5).jpg';


function Student(props){
    return (
        <div  style={{color: 'pink', textAlign:'center',backgroundColor:'Gray', fontSize:'20px'}}>     
            <img src={petchkeyy} alt="petchkeyy" width={500} height={500}/>
            <br/>
            &spades;NAME:{props.name}&spades;
            <br/>
           &diams; NICKNAME:{props.nickname}&diams;
            <br/>
            ID: {props.id}
            <br/>
            IG: {props.ig}
            <br/>
        </div>
    )
}
export default Student;