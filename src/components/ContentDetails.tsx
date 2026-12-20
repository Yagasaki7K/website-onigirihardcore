import styled from 'styled-components'

const ContentDetails = styled.div`
    width: 100%;

    padding: clamp(1rem, 3vw, 20px) clamp(0.75rem, 2vw, 20px) 50px;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 50px;
    background: var(--background);
`

export default ContentDetails
