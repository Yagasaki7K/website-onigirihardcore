import styled from 'styled-components'

const LastNewsDetails = styled.div`
    width: 100%;
    max-width: min(1400px, 100%);
    margin: 0 auto;
    display: flex;

    .container {
        width: 100%;

        input {
            width: 100%;
            padding: 1.2rem;
            border: 2px solid var(--blue);
            font-size: 1.2rem;
            border-radius: 5px;
            margin-top: 20px;
            background: var(--background);
            outline: none;
            color: var(--font);
            cursor: text;
            margin-bottom: 2rem;

            @media (max-width: 835px) {
                font-size: 1rem;
            }
        }

        .header {
            border-bottom: 2px solid var(--blue);
            width: 100%;

            p {
                width: 10rem;
                background: var(--blue);
                color: var(--white);
                padding: 5px 15px;
                margin-bottom: -2px;
                font-weight: bold;
            }
        }

        .content {
            width: 100%;

            display: flex;
            align-items: center;
            gap: clamp(1rem, 3vw, 30px);

            @media (max-width: 560px) {
                align-items: flex-start;
            }

            padding: 20px 0px;

            border-bottom: 2px solid var(--gray);

            &:hover {
                h1 {
                    color: var(--blue);
                }

                cursor: pointer;
            }

            .leftContent {
                flex: 0 1 290px;
                min-width: 0;

                img {
                    display: block;
                    width: 290px;
                    height: 150px;
                    overflow: hidden;
                    object-fit: cover;
                    position: relative;

                    @media (max-width: 835px) {
                        width: 200px;
                        height: 100px;
                    }

                    @media (max-width: 470px){
                        width: min(150px, 38vw);
                        height: 100px;
                    }
                }

                a > span {
                    width: 290px !important;
                    height: 150px !important;
                    display: block;

                    @media (max-width: 835px) {
                        width: 200px !important;
                        height: 100px !important;
                    }

                    @media (max-width: 470px){
                        width: min(150px, 38vw) !important;
                        height: 100px !important;
                    }
                }
            }

            .rightContent {
                flex: 1 1 auto;
                min-width: 0;

                h1 {
                    font-size: 1.5rem;
                    margin-bottom: 0rem;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    color: var(--font);

                    &:hover {
                        color: var(--blue);
                        transition: 0.5s;
                    }

                    @media (max-width: 835px) {
                        font-size: 1rem;
                    }

                    @media (max-width: 670px){
                        font-size: 0.85rem;
                    }
                }

                .categories {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                    align-items: center;
                    margin-top: 0.5rem;

                    span {
                        padding: 0.2rem 0.5rem;
                        font-weight: bold;
                        font-size: 0.8rem;
                        color: var(--white);

                        @media (max-width: 530px){
                            font-size: 0.6rem;
                        }
                    }

                    .tecnologies {
                        background: var(--blue);
                    }

                    .animes {
                        background: var(--red);
                    }

                    .movies {
                        background: var(--green);
                    }

                    .games {
                        background: var(--orange);
                    }

                    .development {
                        background: var(--purple);
                    }
                }

                p {
                    width: 100%;

                    display: -webkit-box;
                    -webkit-line-clamp: 2; /** número de linhas que você quer exibir */
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    color: var(--font)
                }

                i {
                    font-style: normal;
                    font-size: 0.9rem;
                    color: var(--font);

                    @media (max-width: 835px) {
                        font-size: 0.8rem;
                    }

                    @media (max-width: 500px){
                        font-size: 0.6rem;
                    }
                }
            }
        }
    }
`

export default LastNewsDetails
