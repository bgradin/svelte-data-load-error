
export async function load({ params }: { params: { slug: string }}) {
    const name = params.slug.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

    return {
        message: `Hello ${name}`,
    };
}
