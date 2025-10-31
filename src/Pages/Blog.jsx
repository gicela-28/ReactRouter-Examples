import { useEffect } from "react";
import { useFetch } from "../Hooks/useFetch";
import { Link, useSearchParams } from "react-router-dom";
const Blog = () => {
	const [searchParams, setSearchParams] = useSearchParams();

	useEffect(() => {
		setSearchParams({ filter: searchParams.get("filter") });
	}, [searchParams, setSearchParams]);

	const { data, loading, error } = useFetch(
		"https://jsonplaceholder.typicode.com/posts"
	);

	if (loading) return <p>Loading data...</p>;
	if (error) return <p>error......</p>;

	const handleSearch = (e) => {
		const filter = e.target.value;
		setSearchParams({ filter });
	};
	return (
		<>
			<div className="container text-center ">
				<div className="container my-3 mx-auto mb-3">
					<h1>Blog</h1>
					<input type="text" value={searchParams.get("filter") || ""} onChange={handleSearch} className="from-control mx-auto my-3 w-70  flex" placeholder="Search..." />
					{data.filter((item) => {
						let filter = searchParams.get("filter");
						if (!filter) return true;
						let name = item.title.toLowerCase();
						return name.startsWith(filter.toLowerCase());
					})
						.map((item) => (
							<h4 key={item.id}>
								<Link
									to={`/blog/${item.id}`}
									key={item.title}
									className="list-group-item w-100 border border-1 border-dark m-1 p-2 rounded link-offset-2 link-underline link-underline-opacity-0 text-dark text-decoration-none"
								>
									{item.id} - {item.title}
								</Link>
							</h4>
						))}
				</div>


			</div>
		</>
	);
};

export default Blog;
