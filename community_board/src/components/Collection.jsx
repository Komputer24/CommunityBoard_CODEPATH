import Opening from './Opening'

const Collection = () => {
    return (
        <div classname="chessOpenings">
            <table>
                <tbody>
                    <tr>
                        <Opening image="https://www.chess.com/bundles/web/images/achievements/book_mC!T.6431c185.png" name="Alekhine"/>
                        <Opening image="https://www.chess.com/bundles/web/images/achievements/book_nD.6ffd9a1e.png" name="Bird"/>
                        <Opening image="https://www.chess.com/bundles/web/images/achievements/book_mCYQ.d330342c.png" name="Caro-Kann"/>
                    </tr>
                    <tr>
                        <Opening image="https://www.chess.com/bundles/web/images/achievements/book_lB!TkA0Sow.82c108ac.png" name="Catalan"/>
                        <Opening image="https://www.chess.com/bundles/web/images/achievements/book_lB1L.cc63cb5f.png" name="Dutch"/>
                        <Opening image="https://www.chess.com/bundles/web/images/achievements/book_kA.fd6ce04c.png" name="English"/>
                    </tr>
                    <tr>
                        <Opening image="https://www.chess.com/bundles/web/images/achievements/book_mC0S.b9ed7b7e.png" name="French"/>
                        <Opening image="https://www.chess.com/bundles/web/images/achievements/book_lB!TkA2UbsZJ.43434ace.png" name="Grunfield"/>
                        <Opening image="https://www.chess.com/bundles/web/images/achievements/book_mC0Kgv5QfA.60fa8757.png" name="Italian"/>
                    </tr>
                    <tr>
                        <Opening image="https://www.chess.com/bundles/web/images/achievements/book_gvZJow.93271b8f.png" name="KIA"/>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

export default Collection;