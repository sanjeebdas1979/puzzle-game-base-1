import { useSendTransaction } from 'wagmi';
import { encodeFunctionData } from 'viem';
import { appendAttribution } from '../utils/baseIntegration';

export const useBaseTransaction = () => {
  const { sendTransactionAsync, ...rest } = useSendTransaction();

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
    return await sendTransactionAsync({
      to: address,
      data: attributedData,
    });
  };

  return { writeWithAttribution, ...rest };
};

