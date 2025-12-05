import { QueryClient, QueryClientProvider } from "react-query";

import Base from "./_router/Base";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Base />
    </QueryClientProvider>
  );
}

export default App;
