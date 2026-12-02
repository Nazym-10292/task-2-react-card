const styles = {
  card: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    minHeight: '230px',
    padding: '22px',
    border: '1px solid #cfd7ce',
    borderTop: '4px solid #56766a',
    borderRadius: '4px',
    backgroundColor: '#ffffff',
  },
  title: {
    margin: '0 0 12px',
    color: '#263c35',
    fontSize: '1.25rem',
  },
  description: {
    margin: '0 0 18px',
    color: '#56635c',
    lineHeight: 1.5,
  },
  price: {
    marginTop: 'auto',
    marginBottom: '14px',
    color: '#263c35',
    fontWeight: 700,
  },
  button: {
    minHeight: '40px',
    padding: '8px 14px',
    border: '1px solid #56766a',
    borderRadius: '3px',
    backgroundColor: '#56766a',
    color: '#ffffff',
    font: 'inherit',
    cursor: 'pointer',
  },
}

function Card({ title, description, price, onSelect }) {
  return (
    <article style={styles.card}>
      <h2 style={styles.title}>{title}</h2>
      <p style={styles.description}>{description}</p>
      <p style={styles.price}>{price}</p>
      <button style={styles.button} type="button" onClick={onSelect}>
        Подробнее
      </button>
    </article>
  )
}

export default Card
