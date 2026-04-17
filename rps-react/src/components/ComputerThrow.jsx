import styles from './ComputerThrow.module.css'

function ComputerThrow({image, isShuffling}){
    return(
        <section className = {styles.computerSection}>
            <h2>Computer's Turn</h2>
            <div className = {styles.imageConstainer}>
                <img src={`/images/${image}`} alt="Computer Throw" className = {styles.throwImage}/>
            </div>
            {isShuffling && (
                <div className = {styles.shufflingText}>
                     Computer is Thinking...
                </div>
            )}
        </section>
    )
}

export default ComputerThrow
