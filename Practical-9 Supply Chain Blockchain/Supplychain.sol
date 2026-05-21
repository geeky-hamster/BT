// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SupplyChain {
    enum State { Created, Shipped, Delivered }

    struct Product {
        uint id;
        string name;
        address manufacturer;
        State state;
    }

    mapping(uint => Product) public products;

    function createProduct(uint _id, string memory _name) public {
        products[_id] = Product(_id, _name, msg.sender, State.Created);
    }

    function shipProduct(uint _id) public {
        require(products[_id].state == State.Created, "Not in Created state");
        products[_id].state = State.Shipped;
    }

    function deliverProduct(uint _id) public {
        require(products[_id].state == State.Shipped, "Not in Shipped state");
        products[_id].state = State.Delivered;
    }

    function getProduct(uint _id) public view returns (uint, string memory, address, State) {
        Product memory p = products[_id];
        return (p.id, p.name, p.manufacturer, p.state);
    }
}
