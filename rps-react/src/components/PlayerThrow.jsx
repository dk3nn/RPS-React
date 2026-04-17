import styles from './PlayerThrow.module.css'

function PlayerThrow({onSelect, selected, disabled}){
    const throws = ['rock', 'paper', 'scissors']

    return(
        <section className={styles.playerSection}>
            <h2>Choose Your Throw</h2>
            <div className={styles.throwContainer}>
                {throws.map(throwType => (
                    <div key = {throwType} className = {`${styles.throwWrapper} ${selected === throwType ? styles.selected: ''} `} onClick={() => !disabled && onSelect(throwType)}>
                        <img src = {`/images/${throwType}.png`} alt={throwType} className= {styles.throwImage}/>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default PlayerThrow