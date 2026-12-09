// Birch and oak twisted like a rope. Sections share one background and this
// line marks where one ends and the next begins. It sits inside the same side
// padding as the sections and tapers off at both ends.
export default function RopeDivider() {
    return (
        <div className="container-x" role="presentation" aria-hidden="true">
            <div className="rope" />
        </div>
    );
}
