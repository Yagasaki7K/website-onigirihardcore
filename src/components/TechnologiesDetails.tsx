import styled from 'styled-components'

const TecnologiesDetails = styled.div`
        display: flex;
        justify-content: center;
        align-items: center;

        width: 100%;
        max-width: min(1400px, 100%);
        margin: 0 auto;

       .tecnologies {
            display: flex;
            flex-direction: column;
            align-items: center;
            width: 100%;

            .header {
                border-bottom: 2px solid var(--blue);
                width: 100%;

                p {
                    width: 12rem;
                    background: var(--blue);
                    color: var(--white);
                    padding: 5px 10px;
                    margin-bottom: -2px;
                    font-weight: bold;
                }
            }

        .content, .secondContent, .thirdContent {
            width: 100%;
            padding: 20px 0px;

            display: flex;
            align-items: center;
            flex-wrap: wrap;
            row-gap: 5px;
            column-gap: 10px;

            a {
                position: relative;
                display: block;
                overflow: hidden;
                text-decoration: none;
                color: var(--white);
                flex: 1 1 260px;
                max-width: 100%;

                @media (max-width: 600px) {
                    flex-basis: calc(50% - 5px);
                }

                @media (max-width: 420px) {
                    flex-basis: 100%;
                }

                :hover {
                    color: var(--blue);
                    transition: 1s;
                }

                img {
                    width: 100%;
                    height: 12rem;
                    padding: 0;
                    object-fit: cover;
                    filter: brightness(60%);

                    display: block;
                }

                .title {
                    position: absolute;
                    left: 1rem;
                    right: 1rem;
                    bottom: 1rem;

                    h1 {
                        width: 100%;
                        max-width: 14rem;
                        margin-top: 0rem;
                        font-size: 1.2rem;
                        margin-bottom: 0rem;
                        display: -webkit-box;
                        -webkit-line-clamp: 3;
                        -webkit-box-orient: vertical;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }

                    i {
                        font-style: normal;
                        font-size: 0.8rem;
                    }
                }
            }
        }
    }
    `

export default TecnologiesDetails
