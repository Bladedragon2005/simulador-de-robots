function T = rotaX(a)
% Giro de a grados alrededor del eje X, en matriz 4x4
c = cosd(a); s = sind(a);
T = [1 0 0 0; 0 c -s 0; 0 s c 0; 0 0 0 1];
end
