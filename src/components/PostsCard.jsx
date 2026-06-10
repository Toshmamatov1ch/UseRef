function PostsCard({ post }) {
  let { category, date, title, body, author, likes } = post;

  return (
    <div className="max-w-md rounded-2xl bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl">
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-600">
          {category}
        </span>

        <span className="text-sm text-gray-500">{date}</span>
      </div>

      <h2 className="mb-3 text-2xl font-bold text-gray-800">{title}</h2>

      <p className="mb-5 leading-relaxed text-gray-600">{body}</p>

      <div className="border-t pt-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-800">{author}</p>
            <p className="text-sm text-gray-500">Muallif</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xl">❤️</span>
            <span className="font-semibold text-gray-700">{likes}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostsCard;
