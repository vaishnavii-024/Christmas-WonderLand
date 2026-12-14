import Snowfall from 'react-snowfall'

function SnowfallEffect() {
  return (
    <Snowfall
      color="#ffffff"
      snowflakeCount={300}
      speed={[0.5, 2]}
      radius={[1, 3]}
      opacity={[0.3, 0.9]}
      wind={[-0.5, 1]}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 2,
        background: 'transparent'
      }}
    />
  )
}

export default SnowfallEffect