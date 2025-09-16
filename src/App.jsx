import { QueryClient, QueryClientProvider } from '@tanstack/react-query'; // ✅ Step 1: Import
import { injected } from "wagmi/connectors";
import {http, createConfig, WagmiConfig, useConnect, useAccount, useBalance, useSendTransaction} from "wagmi";
import { base, mainnet } from "wagmi/chains";
import './App.css';


// ✅ Step 2: Create a QueryClient instance
const queryClient = new QueryClient();

// Config is defined once, outside the component
const config = createConfig({
    connectors: [injected()],
    chains: [base, mainnet],
    transports: {
        [base.id]: http(),
        [mainnet.id]: http()
    }
});

function App() {
    return (
        <WagmiConfig config={config}>
        <QueryClientProvider client={queryClient}>

                <ConnectButton />
                <Address />
            <Send />

        </QueryClientProvider>
        </WagmiConfig>
    );
}

function ConnectButton() {
    const { connectors, connect } = useConnect();

    return connectors.map((connector) => (
        <button  onClick={() => connect({ connector })}>
            Connect to {connector.name}
        </button>
    ));
}
function Address(){
    const {address} = useAccount();
    const balance = useBalance({address});
    console.log(balance);

    return (<div>
        {address} <br></br>
        {balance?.data?.formatted}
    </div>);
}

function Send(){
    const {data : hash,sendTransaction} = useSendTransaction();

    function sendEth(){

        sendTransaction({
            to: document.getElementById("2").value,
            value: 10000000000
        })
    }


    return( <div>
        <input type="text" id="2" placeholder="Entder address" />
        <button onClick={sendEth}>
            Send
        </button><br></br>
        {hash}
         </div>);
}


export default App;