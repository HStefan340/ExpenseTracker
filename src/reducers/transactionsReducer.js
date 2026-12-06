function transactionsReducer(transactions, action)
{
    switch(action.type)
    {
        case 'ADD_TRANSACTION':
            return [...transactions, action.transaction];

        case 'UPDATE_TRANSACTION':
            return transactions.map((transaction) =>
                transaction.id === action.transaction.id ? action.transaction : transaction,
            );
        
        case 'DELETE_TRANSACTION':
            return transactions.filter((transaction) => transaction.id !== action.id);
        
        default:
            throw new Error(`Unknown action: ${action.type}`);
    }
}

export default transactionsReducer;