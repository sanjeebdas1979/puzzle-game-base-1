import { useSendTransaction, useChainId } from 'wagmi';
import { encodeFunctionData } from 'viem';
import { appendAttribution } from '../utils/baseIntegration';

export const useBaseTransaction = () => {
  const { sendTransactionAsync, ...rest } = useSendTransaction();
  const chainId = useChainId();

  const writeWithAttribution = async ({ address, abi, functionName, args }) => {
    // 1. Encode the original function data
    const originalData = encodeFunctionData({
      abi,
      functionName,
      args,
    });

    // 2. Append the attribution suffix
    const attributedData = appendAttribution(originalData);

    // 3. Send transaction using the attributed data
    // We use sendTransactionAsync to pass the raw data with attribution suffix
    // Explicitly pass chainId to ensure it's sent to the correct network RPC
    return await sendTransactionAsync({
      to: address,
      data: attributedData,
      chainId,
    });
  };

  return { writeWithAttribution, ...rest };
};

