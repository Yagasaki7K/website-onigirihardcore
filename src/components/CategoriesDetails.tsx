import styled from 'styled-components'

const CategoriesDetails = styled.div`

    width: 100%;
    max-width: min(1400px, 100%);
    margin: 0 auto;
    align-items: flex-start;

    display: flex;
    align-items: center;
    row-gap: 20px;
    column-gap: 20px;

    @media (max-width: 900px){
        flex-direction: column;
    }

    .animes, .games {
        width: 9.2rem;
        background: var(--blue);
        color: var(--white);
        padding: 5px 10px;
        margin-bottom: -2px;
        font-weight: bold;
    }

    .movies {
        width: 10rem;
        background: var(--blue);
        color: var(--white);
        padding: 5px 10px;
        margin-bottom: -2px;
        font-weight: bold;
    }

    .firstCategories, .secondCategories, .thirdCategories {
        flex: 1 1 0;
        min-width: 0;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 5px;

        .header {
            border-bottom: 2px solid var(--blue);
            width: 100%;

            margin-bottom: 10px;
        }

        img {
            width: 100%;
            height: clamp(14rem, 28vw, 22rem);
            display: block;
            object-fit: cover;
            transition: 0.5s all ease-in-out;

            :hover {
                transform: scale(1.025);
            }
        }

        .categories-content {
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 20px;
            text-decoration: none;

            > span {
                width: 100% !important;
            }

            h1 {
                width: 100%;
                color: var(--blue);
                display: -webkit-box;
                -webkit-line-clamp: 3; /** número de linhas que você quer exibir */
                -webkit-box-orient: vertical;
                overflow: hidden;
                text-overflow: ellipsis;

                margin: 0;

                @media (max-width: 1225px){
                    font-size: 1.5rem;
                }

                @media (max-width: 925px){
                    font-size: 1.3rem;
                }

                @media (max-width: 850px){
                    font-size: 1rem;
                }

            }
        }

        span {
            i {
                font-style: normal;
                color: var(--gray-alt);
            }

            p {
                width: 100%;
                max-height: 5rem;
                color: var(--gray-alt);
                display: -webkit-box;
                -webkit-line-clamp: 3; /** número de linhas que você quer exibir */
                -webkit-box-orient: vertical;
                overflow: hidden;
                text-overflow: ellipsis;
            }
        }

        .posts {
            width: 100%;

            .post {
                display: flex;
                padding: 20px 0px 10px 0px;
                border-bottom: 2px solid white;

                a {
                    width: 100%;
                    display: flex;
                    gap: 15px;

                    :hover {
                        color: var(--blue);
                    }
                }

                img {
                    width: 4.063rem;
                    height: 4.063rem;
                    flex-shrink: 0;
                    object-fit: cover;
                }

                a > span {
                    width: 4.063rem !important;
                    height: 4.063rem !important;
                    flex-shrink: 0;
                }

                .post-side {
                    min-width: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;

                    h3 {
                        width: 100%;

                        font-weight: 600;
                        font-size: 16px;
                        text-transform: initial;
                        line-height: 20px;

                        display: -webkit-box;
                        -webkit-line-clamp: 2;
                        -webkit-box-orient: vertical;

                        overflow: hidden;
                        text-overflow: ellipsis;

                        margin: 0;
                    }

                    color: var(--font);
                    text-decoration: none;

                    i {
                        font-style: normal;
                        margin-top: -5px;
                        color: var(--gray-alt);
                    }
                }
            }
        }
    }

`

export default CategoriesDetails
