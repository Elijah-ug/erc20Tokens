// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Burnable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";

/// @title AfroBlocks (AFB)
/// @notice Capped ERC20 with Roles, Minting, Burning, Pausing
contract AfroBlocks is ERC20, ERC20Burnable, Pausable, AccessControl {
    bytes32 public constant MINTER_ROLE = keccak256("MINTER_ROLE");
    bytes32 public constant PAUSER_ROLE = keccak256("PAUSER_ROLE");

    uint256 public immutable cap;
    address public immutable treasury;

    error CapExceeded();

    constructor(
        string memory name_,
        string memory symbol_,
        uint256 cap_,
        address owner_,
        address treasury_,
        uint256 initialMint_
    ) ERC20(name_, symbol_) {
        require(owner_ != address(0), "owner zero");
        require(treasury_ != address(0), "treasury zero");
        require(cap_ > 0, "cap zero");
        cap = cap_ * 1e18; // 18 decimals
        treasury = treasury_;

        _grantRole(DEFAULT_ADMIN_ROLE, owner_);
        _grantRole(MINTER_ROLE, owner_);
        _grantRole(PAUSER_ROLE, owner_);

        if (initialMint_ > 0) {
            _mint(treasury_, initialMint_ * 1e18);
        }
    }

    // --- admin ---
    function pause() external onlyRole(PAUSER_ROLE) {
        _pause();
    }

    function unpause() external onlyRole(PAUSER_ROLE) {
        _unpause();
    }

    function mint(address to, uint256 amount) external onlyRole(MINTER_ROLE) {
        _mint(to, amount);
    }

    // --- internal overrides ---
    function _update(address from, address to, uint256 value) internal override {
        if (paused()) revert("paused");
         if (totalSupply() + value > cap) revert CapExceeded();
        super._update(from, to, value);
    }

}
